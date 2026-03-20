import React, { useState } from 'react';
import Welcome from './components/Welcome';
import Questionnaire from './components/Questionnaire';
import Results from './components/Results';
import { evaluateResponses, EvaluationResult, PillarResult, OrgInfo } from './services/evaluator';
import { Loader2 } from 'lucide-react';

type AppState = 'welcome' | 'questionnaire' | 'analyzing' | 'results' | 'error';

export default function App() {
  const [appState, setAppState] = useState<AppState>('welcome');
  const [orgInfo, setOrgInfo] = useState<OrgInfo | null>(null);
  const [evaluationResult, setEvaluationResult] = useState<EvaluationResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleStart = (info: OrgInfo) => {
    setOrgInfo(info);
    setAppState('questionnaire');
  };

  const handleSubmit = async (results: PillarResult[]) => {
    if (!orgInfo) return;
    setAppState('analyzing');
    try {
      const roadmap = await evaluateResponses(orgInfo, results);
      const radarData = {
        Gobernanza_y_Etica: results[0].average,
        Gestion_Ambiental: results[1].average,
        Derechos_Humanos: results[2].average,
        Equidad_e_Inclusion: results[3].average,
        Cadena_de_Valor: results[4].average,
        Innovacion_Comunitaria: results[5].average,
      };
      setEvaluationResult({ radarData, roadmap });
      setAppState('results');
    } catch (error) {
      console.error(error);
      setErrorMessage(error instanceof Error ? error.message : 'Error desconocido');
      setAppState('error');
    }
  };

  const handleRestart = () => {
    setAppState('welcome');
    setOrgInfo(null);
    setEvaluationResult(null);
    setErrorMessage('');
  };

  return (
    <div className="min-h-screen font-sans text-slate-900 relative selection:bg-emerald-200 selection:text-emerald-900">
      {/* Thematic Background */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-slate-50">
        {/* Base Nature Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.15]"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=2574&auto=format&fit=crop')" }}
        ></div>
        {/* Gradient Overlay for Readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/50 via-slate-50/90 to-teal-100/50 backdrop-blur-[4px]"></div>
        {/* Organic Glows */}
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-emerald-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] bg-teal-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-[20%] left-[20%] w-[60%] h-[50%] bg-green-500/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 min-h-screen">
        {appState === 'welcome' && <Welcome onStart={handleStart} />}
        
        {appState === 'questionnaire' && <Questionnaire onSubmit={handleSubmit} />}
        
        {appState === 'analyzing' && (
          <div className="min-h-screen flex flex-col items-center justify-center p-6">
            <Loader2 className="h-12 w-12 text-emerald-600 animate-spin mb-6" />
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Analizando Respuestas</h2>
            <p className="text-slate-600 text-center max-w-md">
              Nuestro motor lógico está evaluando su nivel de madurez ESG y estructurando su hoja de ruta personalizada. Por favor, espere un momento...
            </p>
          </div>
        )}

        {appState === 'results' && evaluationResult && orgInfo && (
          <Results result={evaluationResult} orgInfo={orgInfo} onRestart={handleRestart} />
        )}

        {appState === 'error' && (
          <div className="min-h-screen flex flex-col items-center justify-center p-6">
            <div className="bg-white border border-red-200 rounded-2xl p-8 max-w-md w-full text-center shadow-xl">
              <h2 className="text-2xl font-bold text-red-800 mb-4">Error en la Evaluación</h2>
              <p className="text-red-600 mb-8">{errorMessage}</p>
              <button
                onClick={handleRestart}
                className="px-6 py-2.5 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors font-medium"
              >
                Volver a Intentar
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
