import PanelMetricas from './componentes/PanelMetricas';

/**
 * ╔════════════════════════════════════════════════════════════════╗
 * ║                        ARCHIVO: App.jsx                        ║
 * ║                                                                ║
 * ║ Este es el punto de entrada de la aplicación                  ║
 * ║ Importa y usa el componente PanelMetricas                     ║
 * ╚════════════════════════════════════════════════════════════════╝
 */

function App() {
  return (
    <div>
      {/* Renderizar el componente PanelMetricas */}
      <PanelMetricas />
    </div>
  );
}

export default App;

/**
 * ╔════════════════════════════════════════════════════════════════╗
 * ║                        ESTRUCTURA DEL PROYECTO                 ║
 * ╠════════════════════════════════════════════════════════════════╣
 * ║                                                                ║
 * ║  src/                                                          ║
 * ║  ├── hooks.jsx              🎣 LÓGICA (4 hooks)              ║
 * ║  ├── PanelMetricas.jsx      🎨 COMPONENTE (usa los hooks)    ║
 * ║  ├── App.jsx                📱 PUNTO DE ENTRADA (aquí)        ║
 * ║  └── main.jsx               ⚙️ INICIALIZACIÓN                 ║
 * ║                                                                ║
 * ║ FLUJO:                                                         ║
 * ║ main.jsx → App.jsx → PanelMetricas.jsx → hooks.jsx            ║
 * ║                                                                ║
 * ╚════════════════════════════════════════════════════════════════╝
 */