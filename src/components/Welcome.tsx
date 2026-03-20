import React, { useState, useEffect } from 'react';
import { ArrowRight, Leaf, ShieldCheck, Users, LineChart, Building2, Briefcase, QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

interface WelcomeProps {
  onStart: (orgInfo: { name: string; sector: string }) => void;
}

export default function Welcome({ onStart }: WelcomeProps) {
  const [name, setName] = useState('');
  const [sector, setSector] = useState('');
  const [currentUrl, setCurrentUrl] = useState('');

  useEffect(() => {
    // Use the APP_URL if available, otherwise fallback to window.location.href
    // If we are in the dev environment (ais-dev), we can optionally replace it with ais-pre for the shared URL
    let url = process.env.APP_URL || window.location.href;
    if (url.includes('ais-dev')) {
      url = url.replace('ais-dev', 'ais-pre');
    }
    setCurrentUrl(url);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && sector.trim()) {
      onStart({ name: name.trim(), sector: sector.trim() });
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 font-sans bg-slate-50">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: Branding & Info */}
        <div className="bg-emerald-700 text-white p-10 md:w-5/12 flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-8">
              <Leaf className="h-8 w-8 text-emerald-300" />
              <span className="text-xl font-bold tracking-tight">Foro Sostenibilidad</span>
            </div>
            <h1 className="text-3xl font-bold leading-tight mb-4">
              Sostenibilidad Responsable
            </h1>
            <p className="text-emerald-100 text-sm leading-relaxed mb-8">
              Taller Experiencial: Diseñando una hoja de ruta para la transición justa en el marco del VI Foro Internacional de Desarrollo Sostenible.
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-sm text-emerald-100">
              <ShieldCheck className="h-5 w-5 text-emerald-300" />
              <span>Diagnóstico Estratégico ESG</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-emerald-100">
              <LineChart className="h-5 w-5 text-emerald-300" />
              <span>Análisis de Brechas y KPIs</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-emerald-100">
              <Users className="h-5 w-5 text-emerald-300" />
              <span>Alineación con Estándares (GRI, ISO)</span>
            </div>
          </div>

          {currentUrl && (
            <div className="mt-10 pt-8 border-t border-emerald-600/50 flex flex-col items-center text-center">
              <p className="text-emerald-100 text-xs mb-3 flex items-center justify-center gap-1">
                <QrCode className="w-3 h-3" />
                Escanea para abrir en tu celular
              </p>
              <div className="bg-white p-3 rounded-2xl shadow-sm border border-emerald-100">
                <QRCodeSVG 
                  value={currentUrl} 
                  size={120} 
                  level="H" 
                  includeMargin={false} 
                  fgColor="#047857"
                  bgColor="#ffffff"
                />
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Action */}
        <div className="p-10 md:w-7/12 flex flex-col justify-center">
          <h2 className="text-2xl font-semibold text-slate-800 mb-4">
            Evaluación de la Madurez Corporativa hacia la Sostenibilidad Responsable
          </h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Bienvenido. Como Consultor Experto en Sostenibilidad Corporativa, le guiaré a través de una evaluación técnica para determinar el nivel actual de su organización frente a los retos de la transición justa.
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="orgName" className="block text-sm font-medium text-slate-700 mb-1">
                Nombre de la Organización
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Building2 className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  id="orgName"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
                  placeholder="Ej. Empresa S.A."
                />
              </div>
            </div>

            <div>
              <label htmlFor="orgSector" className="block text-sm font-medium text-slate-700 mb-1">
                Sector al que pertenece
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Briefcase className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  id="orgSector"
                  required
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
                  placeholder="Ej. Manufactura, Energía, Servicios..."
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={!name.trim() || !sector.trim()}
              className="group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-white bg-emerald-600 rounded-xl overflow-hidden transition-all hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="mr-2">Iniciar Diagnóstico</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
