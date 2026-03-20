import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface RadarData {
  Gobernanza_y_Etica: number;
  Gestion_Ambiental: number;
  Derechos_Humanos: number;
  Equidad_e_Inclusion: number;
  Cadena_de_Valor: number;
  Innovacion_Comunitaria: number;
}

export interface PillarAnalysis {
  nombre: string;
  analisis: string;
  conclusion: string;
}

export interface RoadmapData {
  diagnosticoGeneral: string;
  pilares: PillarAnalysis[];
  brechasEstrategicas: string;
  accionesCortoPlazo: string;
  accionesLargoPlazo: string;
  kpis: string;
}

export interface EvaluationResult {
  radarData: RadarData;
  roadmap: RoadmapData;
}

export interface PillarResult {
  title: string;
  average: number;
  customVariables: { text: string; rating: number | 'N/A' }[];
}

export interface OrgInfo {
  name: string;
  sector: string;
}

export async function evaluateResponses(orgInfo: OrgInfo, results: PillarResult[]): Promise<RoadmapData> {
  const prompt = `
Eres un Consultor Experto en Sostenibilidad Corporativa, Transición Justa y Estrategia ESG. Actúas como el motor lógico de una aplicación desarrollada para el Foro Internacional de Desarrollo Sostenible.

El usuario ha completado un diagnóstico cuantitativo calificando variables por cada pilar en una escala de 1 a 4.

**Información de la Organización:**
- Nombre: ${orgInfo.name}
- Sector: ${orgInfo.sector}

**Resultados obtenidos (Promedios sobre 4):**
${results.map(r => `
- ${r.title}: Promedio ${r.average.toFixed(2)}
  Variables adicionales incluidas por la organización:
  ${r.customVariables.length > 0 ? r.customVariables.map(cv => `  * "${cv.text}" (Calificación: ${cv.rating})`).join('\n') : '  Ninguna'}
`).join('\n')}

Con base en estas puntuaciones, el sector de la empresa y las variables personalizadas que han añadido, genera un informe estructurado en formato JSON.

Reglas de Oro:
- Emplea un tono corporativo, propositivo y técnico en todo momento.
- Haz referencia directa a la organización (${orgInfo.name}) y su contexto sectorial.
- El análisis y conclusión de cada pilar debe ser específico a la puntuación obtenida y al sector.
`;

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      diagnosticoGeneral: { type: Type.STRING, description: "Análisis breve y formal de su posición en la transición justa según los promedios y su sector." },
      pilares: {
        type: Type.ARRAY,
        description: "Análisis y conclusiones para cada uno de los 6 pilares evaluados. Deben estar en el mismo orden.",
        items: {
          type: Type.OBJECT,
          properties: {
            nombre: { type: Type.STRING, description: "Nombre del pilar" },
            analisis: { type: Type.STRING, description: "Breve análisis de los resultados obtenidos en este pilar." },
            conclusion: { type: Type.STRING, description: "Conclusión específica y recomendación principal para este pilar." }
          },
          required: ["nombre", "analisis", "conclusion"]
        }
      },
      brechasEstrategicas: { type: Type.STRING, description: "Los puntos críticos y de mayor riesgo detectados." },
      accionesCortoPlazo: { type: Type.STRING, description: "Estrategias de rápida implementación (0-6 meses)." },
      accionesLargoPlazo: { type: Type.STRING, description: "Transformaciones estructurales (6-24 meses)." },
      kpis: { type: Type.STRING, description: "Métricas técnicas y de desempeño sugeridas." }
    },
    required: ["diagnosticoGeneral", "pilares", "brechasEstrategicas", "accionesCortoPlazo", "accionesLargoPlazo", "kpis"]
  };

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: responseSchema,
    }
  });

  const text = response.text;
  if (!text) {
    throw new Error("No se recibió respuesta del modelo.");
  }

  return JSON.parse(text) as RoadmapData;
}
