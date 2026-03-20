import React, { useRef } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { EvaluationResult, OrgInfo } from '../services/evaluator';
import { RefreshCcw, FileText, FileDown, Building2, Briefcase } from 'lucide-react';
import { icontecLogo } from '../logoBase64';

interface ResultsProps {
  result: EvaluationResult;
  orgInfo: OrgInfo;
  onRestart: () => void;
}

export default function Results({ result, orgInfo, onRestart }: ResultsProps) {
  const resultsRef = useRef<HTMLDivElement>(null);

  const data = [
    { subject: 'Gobernanza y Ética', A: result.radarData.Gobernanza_y_Etica, fullMark: 4 },
    { subject: 'Gestión Ambiental', A: result.radarData.Gestion_Ambiental, fullMark: 4 },
    { subject: 'Derechos Humanos', A: result.radarData.Derechos_Humanos, fullMark: 4 },
    { subject: 'Equidad e Inclusión', A: result.radarData.Equidad_e_Inclusion, fullMark: 4 },
    { subject: 'Cadena de Valor', A: result.radarData.Cadena_de_Valor, fullMark: 4 },
    { subject: 'Innovación Comunitaria', A: result.radarData.Innovacion_Comunitaria, fullMark: 4 },
  ];

  const getRatingInfo = (score: number) => {
    if (score < 2.0) return { label: 'DEFICIENTE', color: '#ef4444', bg: 'bg-red-100', text: 'text-red-700' };
    if (score < 3.0) return { label: 'BAJO', color: '#f97316', bg: 'bg-orange-100', text: 'text-orange-700' };
    if (score < 3.6) return { label: 'ACEPTABLE', color: '#eab308', bg: 'bg-yellow-100', text: 'text-yellow-700' };
    return { label: 'DESEMPEÑO FAVORABLE', color: '#22c55e', bg: 'bg-green-100', text: 'text-green-700' };
  };

  const CustomRadarTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const score = data.A;
      const rating = getRatingInfo(score);
      return (
        <div className="bg-white p-4 rounded-xl shadow-lg border border-slate-100">
          <p className="font-bold text-slate-800 mb-1">{data.subject}</p>
          <p className="text-slate-600 mb-2">Puntuación: <span className="font-bold text-slate-900">{score.toFixed(2)}</span> / 4.00</p>
          <span className={`inline-block px-2 py-1 rounded-md text-xs font-bold ${rating.bg} ${rating.text}`}>
            {rating.label}
          </span>
        </div>
      );
    }
    return null;
  };

  const CustomBarTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const score = payload[0].value;
      const rating = getRatingInfo(score);
      return (
        <div className="bg-white p-3 rounded-xl shadow-lg border border-slate-100">
          <p className="text-slate-600 mb-2">Puntuación: <span className="font-bold text-slate-900">{score.toFixed(2)}</span> / 4.00</p>
          <span className={`inline-block px-2 py-1 rounded-md text-xs font-bold ${rating.bg} ${rating.text}`}>
            {rating.label}
          </span>
        </div>
      );
    }
    return null;
  };

  const handleDownloadWord = () => {
    if (!resultsRef.current) return;
    
    // Create a simplified HTML version for Word that includes the text and scores
    const html = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset='utf-8'>
        <title>Hoja de Ruta - Sostenibilidad Responsable</title>
        <style>
          body { font-family: 'Calibri', sans-serif; color: #333; }
          h1, h2, h3, h4 { color: #064e3b; }
          p { line-height: 1.5; }
          .rating { font-weight: bold; padding: 4px 8px; border-radius: 4px; }
          .DEFICIENTE { background: #fee2e2; color: #b91c1c; }
          .BAJO { background: #ffedd5; color: #c2410c; }
          .ACEPTABLE { background: #fef9c3; color: #a16207; }
          .DESEMPEÑO { background: #dcfce7; color: #15803d; }
        </style>
      </head>
      <body>
        <div style="text-align: right; margin-bottom: 20px;">
          <img src="${icontecLogo}" alt="ICONTEC" style="height: 60px;" />
        </div>
        <h1 style="text-align: center; color: #064e3b; border-bottom: 2px solid #064e3b; padding-bottom: 10px;">Resultados del Diagnóstico Estratégico ESG</h1>
        <p style="text-align: center; font-size: 1.2em;"><strong>Organización:</strong> ${orgInfo.name} | <strong>Sector:</strong> ${orgInfo.sector}</p>
        <br />
        
        <h2>Diagnóstico General</h2>
        <p>${result.roadmap.diagnosticoGeneral}</p>
        
        <h2>Análisis por Tema Evaluado</h2>
        ${result.roadmap.pilares.map((pilar, idx) => {
          const matchedData = data.find(d => 
            d.subject.toLowerCase().includes(pilar.nombre.toLowerCase()) || 
            pilar.nombre.toLowerCase().includes(d.subject.toLowerCase())
          );
          const score = matchedData ? matchedData.A : (data[idx]?.A || 0);
          const rating = getRatingInfo(score);
          const ratingClass = rating.label.split(' ')[0]; // For CSS class
          return `
            <h3>${pilar.nombre}</h3>
            <p><strong>Puntuación:</strong> ${score.toFixed(2)} / 4.00 - <span class="rating ${ratingClass}">${rating.label}</span></p>
            <h4>Análisis</h4>
            <p>${pilar.analisis}</p>
            <h4>Conclusiones</h4>
            <p>${pilar.conclusion}</p>
          `;
        }).join('')}
        
        <h2>Brechas Estratégicas</h2>
        <p>${result.roadmap.brechasEstrategicas}</p>
        
        <h2>KPIs Sugeridos</h2>
        <p>${result.roadmap.kpis}</p>
        
        <h2>Acciones a Corto Plazo (0-6 meses)</h2>
        <p>${result.roadmap.accionesCortoPlazo}</p>
        
        <h2>Acciones a Mediano y Largo Plazo (6-24 meses)</h2>
        <p>${result.roadmap.accionesLargoPlazo}</p>
        
        <br /><br /><br />
        <hr />
        <table width="100%">
          <tr>
            <td style="color: #666; font-size: 0.9em;">
              Generado el ${new Date().toLocaleDateString()}<br />
              Documento confidencial y de uso exclusivo.
            </td>
            <td style="text-align: right;">
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;
    
    const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Informe_${orgInfo.name.replace(/\s+/g, '_')}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadPDF = async () => {
    if (!resultsRef.current) return;
    
    try {
      // Dynamically import html2pdf to avoid Vite build/runtime issues
      const html2pdfModule = await import('html2pdf.js');
      const html2pdf = (html2pdfModule.default || html2pdfModule) as any;
      
      const opt = {
        margin:       10,
        filename:     `Informe_${orgInfo.name.replace(/\s+/g, '_')}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };
      
      html2pdf().set(opt).from(resultsRef.current).save();
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Hubo un error al generar el PDF. Por favor, intente nuevamente.");
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header Actions */}
        <div className="bg-emerald-900 rounded-3xl p-8 md:p-10 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-emerald-800 rounded-full opacity-50 blur-3xl"></div>
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Resultados del Diagnóstico Estratégico
              </h1>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-emerald-100 mb-4">
                <div className="flex items-center">
                  <Building2 className="w-5 h-5 mr-2 opacity-80" />
                  <span className="font-medium">{orgInfo.name}</span>
                </div>
                <div className="hidden sm:block text-emerald-400/50">•</div>
                <div className="flex items-center">
                  <Briefcase className="w-5 h-5 mr-2 opacity-80" />
                  <span className="font-medium">{orgInfo.sector}</span>
                </div>
              </div>
              <p className="text-emerald-100/80 max-w-2xl text-lg">
                A continuación, presentamos el análisis de madurez de su organización frente a los pilares de la Transición Justa y su Hoja de Ruta personalizada.
              </p>
            </div>
            
            {/* Download Actions */}
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                onClick={handleDownloadWord}
                className="flex items-center justify-center px-4 py-2.5 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl transition-colors border border-emerald-700 shadow-sm text-sm font-medium"
                title="Descargar en Word"
              >
                <FileText className="w-4 h-4 mr-2" />
                Word
              </button>
              <button
                onClick={handleDownloadPDF}
                className="flex items-center justify-center px-4 py-2.5 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl transition-colors border border-emerald-700 shadow-sm text-sm font-medium"
                title="Descargar en PDF"
              >
                <FileDown className="w-4 h-4 mr-2" />
                PDF
              </button>
            </div>
          </div>
        </div>

        {/* Printable Report Container */}
        <div id="results-container" ref={resultsRef} className="bg-white/95 backdrop-blur rounded-3xl shadow-xl border border-slate-200/60 p-8 md:p-12">
          
          {/* Report Header for PDF */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 border-b-2 border-emerald-800 pb-8 gap-6">
            <div>
              <h2 className="text-3xl font-bold text-emerald-900 mb-2">Informe de Sostenibilidad Responsable</h2>
              <p className="text-lg text-slate-600">Organización: <strong className="text-slate-800">{orgInfo.name}</strong> | Sector: <strong className="text-slate-800">{orgInfo.sector}</strong></p>
            </div>
            <img src={icontecLogo} alt="ICONTEC" className="h-12 object-contain" />
          </div>

          {/* Radar Chart Section */}
          <div className="mb-16 flex flex-col items-center">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Perfil Global de Madurez ESG</h3>
            <div className="w-full max-w-2xl h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 12, fontWeight: 500 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 4]} tick={{ fill: '#94a3b8' }} />
                  <Radar
                    name="Puntuación"
                    dataKey="A"
                    stroke="#059669"
                    fill="#10b981"
                    fillOpacity={0.4}
                  />
                  <RechartsTooltip content={<CustomRadarTooltip />} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* General Diagnosis */}
          <div className="mb-16 prose prose-slate max-w-none">
            <h3 className="text-2xl font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4">Diagnóstico General</h3>
            <p className="text-slate-700 leading-relaxed text-lg">{result.roadmap.diagnosticoGeneral}</p>
          </div>

          {/* Pillars Analysis */}
          <div className="mb-16 space-y-12">
            <h3 className="text-2xl font-bold text-slate-800 border-b border-slate-200 pb-2 mb-6">Análisis por Tema Evaluado</h3>
            
            {result.roadmap.pilares.map((pilar, idx) => {
              // Try to match by name first, fallback to index if not found
              const matchedData = data.find(d => 
                d.subject.toLowerCase().includes(pilar.nombre.toLowerCase()) || 
                pilar.nombre.toLowerCase().includes(d.subject.toLowerCase())
              );
              const score = matchedData ? matchedData.A : (data[idx]?.A || 0);
              const rating = getRatingInfo(score);

              return (
                <div key={idx} className="bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                    <h4 className="text-xl font-bold text-emerald-800">{pilar.nombre}</h4>
                    <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100">
                      <span className="text-2xl font-black text-slate-700">{score.toFixed(2)}<span className="text-sm text-slate-400 font-normal">/4.00</span></span>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider ${rating.bg} ${rating.text}`}>
                        {rating.label}
                      </span>
                    </div>
                  </div>

                  {/* Individual Chart */}
                  <div className="h-16 w-full mb-8 bg-white rounded-xl p-2 border border-slate-100 shadow-sm">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart layout="vertical" data={[{ name: 'Score', value: score }]} margin={{ top: 0, right: 50, left: 0, bottom: 0 }}>
                        <XAxis type="number" domain={[0, 4]} hide />
                        <YAxis type="category" dataKey="name" hide />
                        <RechartsTooltip cursor={{fill: 'transparent'}} content={<CustomBarTooltip />} />
                        <Bar dataKey="value" fill={rating.color} radius={[0, 4, 4, 0]} barSize={24} label={{ position: 'right', fill: '#475569', fontWeight: 'bold', formatter: (val: number) => val.toFixed(2) }} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h5 className="font-semibold text-slate-800 mb-2 flex items-center"><span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span>Análisis</h5>
                      <p className="text-slate-600 text-sm leading-relaxed">{pilar.analisis}</p>
                    </div>
                    <div>
                      <h5 className="font-semibold text-slate-800 mb-2 flex items-center"><span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span>Conclusiones</h5>
                      <p className="text-slate-600 text-sm leading-relaxed">{pilar.conclusion}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Roadmap Sections */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-red-50 p-6 md:p-8 rounded-2xl border border-red-100">
              <h3 className="text-lg font-bold text-red-800 mb-3">Brechas Estratégicas</h3>
              <p className="text-red-700 text-sm leading-relaxed">{result.roadmap.brechasEstrategicas}</p>
            </div>
            <div className="bg-blue-50 p-6 md:p-8 rounded-2xl border border-blue-100">
              <h3 className="text-lg font-bold text-blue-800 mb-3">KPIs Sugeridos</h3>
              <p className="text-blue-700 text-sm leading-relaxed">{result.roadmap.kpis}</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-emerald-50 p-6 md:p-8 rounded-2xl border border-emerald-100">
              <h3 className="text-lg font-bold text-emerald-800 mb-3">Acciones a Corto Plazo (0-6 meses)</h3>
              <p className="text-emerald-700 text-sm leading-relaxed">{result.roadmap.accionesCortoPlazo}</p>
            </div>
            <div className="bg-indigo-50 p-6 md:p-8 rounded-2xl border border-indigo-100">
              <h3 className="text-lg font-bold text-indigo-800 mb-3">Acciones a Mediano y Largo Plazo (6-24 meses)</h3>
              <p className="text-indigo-700 text-sm leading-relaxed">{result.roadmap.accionesLargoPlazo}</p>
            </div>
          </div>

          {/* Report Footer */}
          <div className="mt-16 pt-8 border-t border-slate-200 flex justify-between items-end">
            <div className="text-sm text-slate-500">
              <p>Generado el {new Date().toLocaleDateString()}</p>
              <p>Documento confidencial y de uso exclusivo.</p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-center pt-4 pb-12">
          <button
            onClick={onRestart}
            className="flex items-center px-6 py-3 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-sm"
          >
            <RefreshCcw className="mr-2 h-4 w-4" />
            Realizar Nueva Evaluación
          </button>
        </div>

      </div>
    </div>
  );
}

