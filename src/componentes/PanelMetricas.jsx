import { AlertCircle, RotateCcw, Plus, Minus, BarChart3 } from 'lucide-react';
import { useContador, useAlerta, useDocumentTitle, useEstadisticas } from '../hooks/hooks';

/**
 * Panel de Métricas - Tailwind CSS 4.2.1
 * Centrado y Rosa
 */

function PanelMetricas() {
  const { contador, historial, incrementar, decrementar, reiniciar } = useContador(0);
  const { alerta, umbral, cambiarUmbral } = useAlerta(contador, 10);
  const estadisticas = useEstadisticas(historial);
  useDocumentTitle(contador);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 p-4 md:p-8 flex items-center justify-center">
      <div className="w-full max-w-2xl">
        
        {/* ENCABEZADO CENTRADO */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <BarChart3 className="w-8 h-8 text-rose-600" />
            <h1 className="text-5xl font-black text-rose-600">
              Panel de Métricas
            </h1>
            <BarChart3 className="w-8 h-8 text-rose-600" />
          </div>
          <p className="text-lg text-pink-600 font-semibold">
            Gestor interactivo de contadores en tiempo real
          </p>
        </div>

        {/* TARJETA PRINCIPAL */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-pink-100 mb-8">
          
          {/* ALERTA */}
          {alerta && (
            <div className="mb-6 p-4 bg-pink-100 border-2 border-rose-300 rounded-2xl animate-pulse">
              <div className="flex items-center gap-3 justify-center">
                <AlertCircle className="w-6 h-6 text-rose-600" />
                <div className="text-center">
                  <p className="font-bold text-rose-700">¡Alerta activada!</p>
                  <p className="text-sm text-rose-600">
                    Contador ({contador}) supera umbral ({umbral})
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* NÚMERO GRANDE */}
          <div className="text-center mb-8">
            <p className="text-sm font-bold text-pink-400 uppercase tracking-widest mb-4">
              Valor Actual
            </p>
            <div
              className={`text-9xl font-black font-mono transition-all duration-300 ${
                alerta
                  ? 'text-rose-400'
                  : 'text-rose-500'
              }`}
            >
              {contador}
            </div>
          </div>

          {/* BOTONES */}
          <div className="flex justify-center gap-4 mb-8 flex-wrap">
            <button
              onClick={decrementar}
              className="bg-red-400 hover:bg-red-500 active:scale-95 text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-lg hover:shadow-xl flex flex-col items-center gap-2"
            >
              <Minus className="w-6 h-6" />
              <span className="text-sm">Menos</span>
            </button>

            <button
              onClick={reiniciar}
              className="bg-gray-400 hover:bg-gray-500 active:scale-95 text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-lg hover:shadow-xl flex flex-col items-center gap-2"
            >
              <RotateCcw className="w-6 h-6" />
              <span className="text-sm">Reset</span>
            </button>

            <button
              onClick={incrementar}
              className="bg-pink-400 hover:bg-pink-500 active:scale-95 text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-lg hover:shadow-xl flex flex-col items-center gap-2"
            >
              <Plus className="w-6 h-6" />
              <span className="text-sm">Más</span>
            </button>
          </div>

          {/* CONTROL UMBRAL */}
          <div className="bg-pink-50 rounded-2xl p-6 border border-pink-200 mb-8">
            <label className="block text-center">
              <p className="text-sm font-bold text-rose-700 uppercase tracking-widest mb-4">
                ⚡ Umbral de Alerta
              </p>
              <div className="flex items-center justify-center gap-4">
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={umbral}
                  onChange={(e) => cambiarUmbral(e.target.value)}
                  className="w-48 h-2 bg-pink-200 rounded-full cursor-pointer"
                  style={{
                    accentColor: '#f43f5e'
                  }}
                />
                <div className="bg-white border-2 border-rose-300 rounded-lg px-4 py-2 font-bold text-rose-600 text-lg w-16 text-center">
                  {umbral}
                </div>
              </div>
            </label>
            <p className="text-xs text-rose-600 mt-4 text-center">
              La alerta se activará cuando contador supere {umbral}
            </p>
          </div>
        </div>

        {/* HISTORIAL */}
        {historial.length > 0 && (
          <div className="bg-white rounded-3xl shadow-2xl p-8 border border-pink-100 mb-8">
            <p className="text-sm font-bold text-pink-600 uppercase tracking-widest mb-6 text-center">
              📊 Historial (últimos 5)
            </p>

            <div className="space-y-3 max-w-md mx-auto">
              {historial.map((valor, indice) => (
                <div
                  key={indice}
                  className="flex items-center justify-between p-4 bg-pink-50 rounded-xl border border-pink-200 hover:border-pink-400 transition-all"
                  style={{
                    animation: `slideIn 0.3s ease-out ${indice * 0.1}s both`
                  }}
                >
                  <span className="text-sm font-bold text-rose-600">Paso {indice + 1}</span>
                  <span className="text-3xl font-black text-rose-500">
                    {valor}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ESTADÍSTICAS */}
        {historial.length > 0 && (
          <div className="bg-white rounded-3xl shadow-2xl p-8 border border-pink-100">
            <p className="text-sm font-bold text-pink-600 uppercase tracking-widest mb-6 text-center">
              📈 Estadísticas
            </p>

            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
              <div className="text-center p-4 bg-rose-50 rounded-2xl border border-rose-200">
                <p className="text-xs font-bold text-rose-700 mb-2">Máximo</p>
                <p className="text-3xl font-black text-rose-600">
                  {estadisticas.maximo}
                </p>
              </div>

              <div className="text-center p-4 bg-pink-50 rounded-2xl border border-pink-200">
                <p className="text-xs font-bold text-pink-700 mb-2">Mínimo</p>
                <p className="text-3xl font-black text-pink-600">
                  {estadisticas.minimo}
                </p>
              </div>

              <div className="text-center p-4 bg-rose-50 rounded-2xl border border-rose-200">
                <p className="text-xs font-bold text-rose-700 mb-2">Promedio</p>
                <p className="text-3xl font-black text-rose-600">
                  {estadisticas.promedio}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* FOOTER */}
        <div className="text-center text-sm text-pink-400 py-8">
          <p>✨ Hecho con React, Hooks y Tailwind CSS 4.2.1</p>
        </div>
      </div>

      {/* ANIMACIONES */}
      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}

export default PanelMetricas;