import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Plus } from 'lucide-react';
import { PillarResult } from '../services/evaluator';

const PILLARS = [
  {
    title: "Gobernanza y Ética Empresarial",
    context: "Evolución de los reportes de sostenibilidad y toma de decisiones.",
    options: [
      "La alta dirección integra activamente los criterios ASG en la estrategia corporativa.",
      "Existen comités específicos de sostenibilidad a nivel de junta directiva.",
      "Se publican reportes de sostenibilidad anuales bajo estándares internacionales (GRI, SASB).",
      "Los KPIs de sostenibilidad están vinculados a la remuneración de los directivos.",
      "Se cuenta con un código de ética y conducta actualizado y de cumplimiento obligatorio.",
      "Existen canales de denuncia anónimos y efectivos para irregularidades éticas.",
      "Se realizan auditorías externas independientes sobre la gestión ASG.",
      "La gestión de riesgos corporativos incluye explícitamente riesgos climáticos y sociales.",
      "Existe una política clara de anticorrupción y prevención del soborno.",
      "Se mantiene un diálogo abierto y estructurado con los grupos de interés (stakeholders)."
    ]
  },
  {
    title: "Gestión y Mitigación de Impacto Ambiental",
    context: "Descarbonización (Cero Neto), Declaraciones Ambientales de Producto (DAP), Eficiencia Energética y Circularidad (ISO 59000).",
    options: [
      "La organización tiene metas de descarbonización (Cero Neto) basadas en la ciencia.",
      "Se mide y verifica regularmente la huella de carbono (Alcances 1, 2 y 3).",
      "Se implementan proyectos de eficiencia energética en las operaciones principales.",
      "Se utilizan fuentes de energía renovable en un porcentaje significativo.",
      "Se aplican principios de economía circular (reducción, reutilización, reciclaje).",
      "Se cuenta con Declaraciones Ambientales de Producto (DAP) para los servicios/productos.",
      "Existen metas claras para la reducción del consumo de agua y gestión de vertimientos.",
      "Se implementan estrategias para la protección y restauración de la biodiversidad.",
      "Se gestionan adecuadamente los residuos peligrosos y no peligrosos.",
      "La empresa invierte en tecnologías limpias para optimizar sus procesos productivos."
    ]
  },
  {
    title: "Derechos Humanos y Bienestar Laboral",
    context: "El balance social como pilar de la sostenibilidad.",
    options: [
      "Existe una política formal de respeto a los Derechos Humanos alineada con la ONU.",
      "Se realizan procesos de debida diligencia en Derechos Humanos periódicamente.",
      "Se garantiza un entorno de trabajo seguro y saludable (Sistemas HSEQ).",
      "Se promueve el equilibrio entre la vida laboral y personal de los colaboradores.",
      "Existen programas de salud mental y bienestar integral para los empleados.",
      "Se respeta la libertad de asociación y el derecho a la negociación colectiva.",
      "Se cuenta con mecanismos de reparación para posibles vulneraciones a los DD.HH.",
      "Se ofrecen salarios dignos y beneficios superiores a los de ley.",
      "Existen programas de capacitación y desarrollo profesional continuo.",
      "Se previene y sanciona estrictamente cualquier forma de trabajo forzoso o infantil."
    ]
  },
  {
    title: "Equidad, Diversidad e Inclusión",
    context: "La sostenibilidad desde la perspectiva de la igualdad en contextos empresariales.",
    options: [
      "Se cuenta con una política formal de diversidad, equidad e inclusión (DEI).",
      "Existen metas medibles para aumentar la representación de grupos subrepresentados.",
      "Se garantiza la equidad salarial entre géneros para cargos de igual responsabilidad.",
      "Se implementan procesos de selección y promoción libres de sesgos inconscientes.",
      "Existen programas de liderazgo específicos para mujeres y minorías.",
      "Se fomenta un ambiente de trabajo libre de acoso y discriminación.",
      "Las instalaciones y canales digitales son accesibles para personas con discapacidad.",
      "Se apoya la diversidad en la cadena de suministro (compras inclusivas).",
      "Se realizan capacitaciones regulares sobre sesgos y cultura inclusiva.",
      "Se miden y reportan públicamente los indicadores de diversidad e inclusión."
    ]
  },
  {
    title: "Cadena de Valor Sostenible",
    context: "Finanzas sostenibles (ISO 32210) y movilización de recursos.",
    options: [
      "Se exigen criterios ASG en la selección y evaluación de proveedores.",
      "Se realizan auditorías de sostenibilidad a los proveedores críticos.",
      "Se apoya a las pymes de la cadena de valor en su transición hacia la sostenibilidad.",
      "Existen cláusulas contractuales sobre cumplimiento ambiental y derechos humanos.",
      "Se promueve la trazabilidad total de las materias primas utilizadas.",
      "Se incentiva la reducción de la huella de carbono en la logística y distribución.",
      "Se utilizan instrumentos de financiamiento sostenible (ej. confirming verde).",
      "Se fomenta la economía local priorizando proveedores de la región.",
      "Se colabora con proveedores para el ecodiseño de productos y empaques.",
      "Se cuenta con un código de conducta específico para proveedores y contratistas."
    ]
  },
  {
    title: "Innovación y Resiliencia Comunitaria",
    context: "Inteligencia Artificial para la sostenibilidad y gestión de la biodiversidad (ISO 17298).",
    options: [
      "Se invierte en I+D para desarrollar soluciones sostenibles y de bajo impacto.",
      "Se utiliza Inteligencia Artificial o análisis de datos para optimizar recursos.",
      "Se implementan proyectos de inversión social estratégica en las comunidades locales.",
      "Se evalúan y mitigan los impactos sociales de las operaciones en el territorio.",
      "Se fomenta el voluntariado corporativo y la participación ciudadana.",
      "Se establecen alianzas (ODS 17) con ONG, academia y gobierno local.",
      "Se cuenta con planes de continuidad del negocio frente a riesgos climáticos.",
      "Se apoya el desarrollo de capacidades y educación en las comunidades de influencia.",
      "Se promueve la transferencia de tecnología limpia hacia la comunidad o sector.",
      "La empresa adapta activamente su modelo de negocio a los retos del cambio climático."
    ]
  }
];

type Rating = 1 | 2 | 3 | 4 | 'N/A' | null;

interface OptionState {
  text: string;
  rating: Rating;
  isCustom?: boolean;
}

interface PillarState {
  title: string;
  context: string;
  options: OptionState[];
}

interface QuestionnaireProps {
  onSubmit: (results: PillarResult[]) => void;
}

export default function Questionnaire({ onSubmit }: QuestionnaireProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [newVariable, setNewVariable] = useState('');
  const [pillars, setPillars] = useState<PillarState[]>(
    PILLARS.map(p => ({
      title: p.title,
      context: p.context,
      options: p.options.map(text => ({ text, rating: null }))
    }))
  );

  const handleRatingChange = (optIdx: number, val: Rating) => {
    const newPillars = [...pillars];
    newPillars[currentStep].options[optIdx].rating = val;
    setPillars(newPillars);
  };

  const handleAddVariable = () => {
    if (newVariable.trim()) {
      const newPillars = [...pillars];
      newPillars[currentStep].options.push({ 
        text: newVariable.trim(), 
        rating: null, 
        isCustom: true 
      });
      setPillars(newPillars);
      setNewVariable('');
    }
  };

  const currentPillar = pillars[currentStep];
  const isStepComplete = !currentPillar.options.some(o => o.rating === null);

  const handleNext = () => {
    if (currentStep < pillars.length - 1) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    } else {
      const results: PillarResult[] = pillars.map(p => {
        const validRatings = p.options.filter(o => typeof o.rating === 'number') as { rating: number }[];
        const average = validRatings.length > 0 
          ? validRatings.reduce((sum, opt) => sum + opt.rating, 0) / validRatings.length 
          : 0;
        
        const customVariables = p.options
          .filter(o => o.isCustom && o.rating !== null)
          .map(o => ({ text: o.text, rating: o.rating as number | 'N/A' }));

        return {
          title: p.title,
          average,
          customVariables
        };
      });
      onSubmit(results);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo(0, 0);
    }
  };

  const progress = ((currentStep + 1) / pillars.length) * 100;

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl w-full">
        
        {/* Header & Progress */}
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-emerald-600 tracking-wide uppercase mb-2">
            Pilar {currentStep + 1} de {pillars.length}
          </h2>
          <div className="w-full bg-slate-200 rounded-full h-2.5">
            <div 
              className="bg-emerald-600 h-2.5 rounded-full transition-all duration-500 ease-out" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 md:p-10">
          <h3 className="text-2xl font-bold text-slate-900 mb-2">
            {currentPillar.title}
          </h3>
          <p className="text-sm text-slate-500 italic mb-8">
            Contexto: {currentPillar.context}
          </p>
          
          <div className="mb-8 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <p className="text-sm text-slate-700 font-medium text-center">
              Califique cada afirmación de 1 a 4, siendo 1 la más baja (Nulo/Desacuerdo) y 4 la más alta (Avanzado/Acuerdo). Seleccione N/A si no aplica.
            </p>
          </div>

          <div className="space-y-4 mb-10">
            {currentPillar.options.map((opt, idx) => (
              <div key={idx} className="flex flex-col lg:flex-row lg:items-center justify-between p-4 bg-white border border-slate-100 rounded-xl hover:border-emerald-200 transition-colors gap-4 shadow-sm">
                <p className="text-sm text-slate-800 lg:w-3/5 leading-relaxed font-medium">
                  {idx + 1}. {opt.text}
                  {opt.isCustom && <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-100 text-emerald-800">Personalizada</span>}
                </p>
                <div className="flex flex-wrap gap-2 lg:w-2/5 justify-start lg:justify-end">
                  {[1, 2, 3, 4, 'N/A'].map(val => (
                    <button
                      key={val}
                      onClick={() => handleRatingChange(idx, val as Rating)}
                      className={`px-3 py-2 rounded-lg flex items-center justify-center text-sm font-bold transition-all ${
                        opt.rating === val
                          ? 'bg-emerald-600 text-white shadow-md scale-105'
                          : 'bg-slate-100 text-slate-500 hover:bg-emerald-100 hover:text-emerald-700'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Add Custom Variable */}
          <div className="mb-10 p-6 bg-slate-50 border border-slate-200 rounded-xl">
            <h4 className="text-sm font-semibold text-slate-800 mb-3">¿Desea evaluar una variable adicional en este pilar?</h4>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={newVariable}
                onChange={(e) => setNewVariable(e.target.value)}
                placeholder="Escriba una nueva afirmación para evaluar..."
                className="flex-1 px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
              />
              <button
                onClick={handleAddVariable}
                disabled={!newVariable.trim()}
                className="inline-flex items-center justify-center px-4 py-2.5 border border-transparent text-sm font-medium rounded-xl text-emerald-700 bg-emerald-100 hover:bg-emerald-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Plus className="h-4 w-4 mr-2" />
                Añadir Variable
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between pt-6 border-t border-slate-100">
            <button
              onClick={handlePrev}
              disabled={currentStep === 0}
              className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                currentStep === 0 
                  ? 'text-slate-400 cursor-not-allowed' 
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Anterior
            </button>

            <button
              onClick={handleNext}
              disabled={!isStepComplete}
              className={`flex items-center px-6 py-2.5 text-sm font-medium rounded-lg text-white transition-all ${
                !isStepComplete
                  ? 'bg-emerald-300 cursor-not-allowed'
                  : 'bg-emerald-600 hover:bg-emerald-700 shadow-sm'
              }`}
            >
              {currentStep === pillars.length - 1 ? (
                <>
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Finalizar Evaluación
                </>
              ) : (
                <>
                  Siguiente
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
