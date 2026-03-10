import { useState, useEffect, useMemo } from 'react';

/**
 * ╔════════════════════════════════════════════════════════════════╗
 * ║                     HOOKS PERSONALIZADOS                       ║
 * ║                                                                ║
 * ║ Archivo JSX que contiene TODA la lógica:                      ║
 * ║ - useState para estado                                         ║
 * ║ - useEffect para efectos secundarios                           ║
 * ║ - useMemo para optimizaciones                                  ║
 * ║                                                                ║
 * ║ NO renderiza nada, solo exporta funciones (hooks)             ║
 * ╚════════════════════════════════════════════════════════════════╝
 */

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// HOOK 1: useContador
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

/**
 * Hook para gestionar un contador con historial automático
 * 
 * @param {number} valorInicial - Valor inicial del contador (por defecto 0)
 * @returns {Object} - { contador, historial, incrementar, decrementar, ... }
 */
export const useContador = (valorInicial = 0) => {
  // ESTADO 1: Contador
  const [contador, setContador] = useState(valorInicial);

  // ESTADO 2: Historial de últimos 5 valores
  const [historial, setHistorial] = useState([]);

  // FUNCIÓN: Incrementar (+1)
  const incrementar = () => {
    setContador(prev => {
      const nuevoValor = prev + 1;
      setHistorial(hist => {
        const nuevoHistorial = [...hist, nuevoValor];
        return nuevoHistorial.slice(-5); // Mantener solo últimos 5
      });
      return nuevoValor;
    });
  };

  // FUNCIÓN: Decrementar (-1)
  const decrementar = () => {
    setContador(prev => {
      const nuevoValor = prev - 1;
      setHistorial(hist => {
        const nuevoHistorial = [...hist, nuevoValor];
        return nuevoHistorial.slice(-5);
      });
      return nuevoValor;
    });
  };

  // FUNCIÓN: Reiniciar
  const reiniciar = () => {
    setContador(valorInicial);
    setHistorial([]);
  };

  // FUNCIÓN: Incrementar por cantidad específica
  const incrementarPor = (cantidad) => {
    setContador(prev => {
      const nuevoValor = prev + cantidad;
      setHistorial(hist => {
        const nuevoHistorial = [...hist, nuevoValor];
        return nuevoHistorial.slice(-5);
      });
      return nuevoValor;
    });
  };

  // FUNCIÓN: Decrementar por cantidad específica
  const decrementarPor = (cantidad) => {
    setContador(prev => {
      const nuevoValor = prev - cantidad;
      setHistorial(hist => {
        const nuevoHistorial = [...hist, nuevoValor];
        return nuevoHistorial.slice(-5);
      });
      return nuevoValor;
    });
  };

  // FUNCIÓN: Establecer valor específico
  const establecer = (valor) => {
    setContador(valor);
    setHistorial(hist => {
      const nuevoHistorial = [...hist, valor];
      return nuevoHistorial.slice(-5);
    });
  };

  // FUNCIÓN: Limpiar historial sin afectar contador
  const limpiarHistorial = () => {
    setHistorial([]);
  };

  // RETORNAR: Estado y funciones
  return {
    contador,
    historial,
    incrementar,
    decrementar,
    reiniciar,
    incrementarPor,
    decrementarPor,
    establecer,
    limpiarHistorial
  };
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// HOOK 2: useAlerta
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

/**
 * Hook para detectar si un valor supera un umbral
 * 
 * @param {number} valor - El valor a monitorear
 * @param {number} umbralInicial - Valor inicial del umbral (por defecto 10)
 * @returns {Object} - { alerta, umbral, cambiarUmbral, ... }
 */
export const useAlerta = (valor, umbralInicial = 10) => {
  // ESTADO 1: Bandera de alerta
  const [alerta, setAlerta] = useState(false);

  // ESTADO 2: Valor del umbral
  const [umbral, setUmbral] = useState(umbralInicial);

  // ╔═════════════════════════════════════════════════════════════╗
  // ║ EFECTO: Detectar si se supera el umbral                    ║
  // ║                                                             ║
  // ║ Se ejecuta AUTOMÁTICAMENTE cada vez que cambien:           ║
  // ║ - valor (parámetro del hook)                               ║
  // ║ - umbral (estado del hook)                                 ║
  // ╚═════════════════════════════════════════════════════════════╝
  useEffect(() => {
    if (valor > umbral) {
      setAlerta(true);
    } else {
      setAlerta(false);
    }
  }, [valor, umbral]); // DEPENDENCIAS: cuándo ejecutar

  // FUNCIÓN: Cambiar el umbral
  const cambiarUmbral = (nuevoUmbral) => {
    setUmbral(Number(nuevoUmbral));
  };

  // FUNCIÓN: Resetear umbral al valor inicial
  const resetearUmbral = () => {
    setUmbral(umbralInicial);
  };

  // FUNCIÓN: Incrementar umbral
  const incrementarUmbral = (cantidad = 1) => {
    setUmbral(prev => prev + cantidad);
  };

  // FUNCIÓN: Decrementar umbral
  const decrementarUmbral = (cantidad = 1) => {
    setUmbral(prev => prev - cantidad);
  };

  // RETORNAR: Estado y funciones
  return {
    alerta,
    umbral,
    cambiarUmbral,
    resetearUmbral,
    incrementarUmbral,
    decrementarUmbral
  };
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// HOOK 3: useDocumentTitle
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

/**
 * Hook para actualizar el título del documento (pestaña del navegador)
 * 
 * @param {string|number} valor - El valor a mostrar
 * @param {string} prefijo - Texto antes del valor (por defecto "Contador:")
 * @param {string} sufijo - Texto después del valor (por defecto "- Panel de Métricas")
 */
export const useDocumentTitle = (
  valor,
  prefijo = 'Contador:',
  sufijo = '- Panel de Métricas'
) => {
  // ╔═════════════════════════════════════════════════════════════╗
  // ║ EFECTO: Actualizar título y restaurar al desmontar         ║
  // ║                                                             ║
  // ║ Se ejecuta AUTOMÁTICAMENTE cada vez que cambien:           ║
  // ║ - valor                                                     ║
  // ║ - prefijo                                                   ║
  // ║ - sufijo                                                    ║
  // ║                                                             ║
  // ║ Función de retorno = LIMPIEZA (se ejecuta al desmontar)    ║
  // ╚═════════════════════════════════════════════════════════════╝
  useEffect(() => {
    // Guardar título original
    const tituloOriginal = document.title;

    // Construir nuevo título
    const tituloCompleto = `${prefijo} ${valor} ${sufijo}`;

    // Actualizar título del navegador
    document.title = tituloCompleto;

    // ┌─────────────────────────────────────────────────────────┐
    // │ FUNCIÓN DE LIMPIEZA                                     │
    // │ Se ejecuta cuando el componente se desmonta             │
    // │ o cuando cambian las dependencias                        │
    // └─────────────────────────────────────────────────────────┘
    return () => {
      document.title = tituloOriginal;
    };
  }, [valor, prefijo, sufijo]); // DEPENDENCIAS
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// HOOK 4: useEstadisticas
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

/**
 * Hook para calcular estadísticas del historial de forma eficiente
 * 
 * @param {Array<number>} historial - Array de valores numéricos
 * @returns {Object} - { maximo, minimo, promedio, suma, cantidad, rango }
 */
export const useEstadisticas = (historial) => {
  // ╔═════════════════════════════════════════════════════════════╗
  // ║ OPTIMIZACIÓN: useMemo para cálculos complejos              ║
  // ║                                                             ║
  // ║ Solo RECALCULA cuando cambia historial                     ║
  // ║ Evita cálculos innecesarios en cada render                ║
  // ╚═════════════════════════════════════════════════════════════╝
  const estadisticas = useMemo(() => {
    // Si no hay historial, retornar valores nulos
    if (!historial || historial.length === 0) {
      return {
        maximo: null,
        minimo: null,
        promedio: null,
        suma: 0,
        cantidad: 0,
        rango: null
      };
    }

    // CÁLCULOS
    const cantidad = historial.length;
    const suma = historial.reduce((acc, val) => acc + val, 0);
    const promedio = suma / cantidad;
    const maximo = Math.max(...historial);
    const minimo = Math.min(...historial);
    const rango = maximo - minimo;

    // RETORNAR resultados
    return {
      maximo,
      minimo,
      promedio: parseFloat(promedio.toFixed(2)),
      suma,
      cantidad,
      rango
    };
  }, [historial]); // DEPENDENCIA: recalcular solo si cambia historial

  // RETORNAR: Objeto con estadísticas
  return estadisticas;
};

/**
 * ╔════════════════════════════════════════════════════════════════╗
 * ║                    RESUMEN DE HOOKS                            ║
 * ╠════════════════════════════════════════════════════════════════╣
 * ║                                                                ║
 * ║ 1. useContador(0)                                             ║
 * ║    → useState x2 (contador, historial)                        ║
 * ║    → Retorna: { contador, incrementar, decrementar, ... }     ║
 * ║                                                                ║
 * ║ 2. useAlerta(valor, 10)                                       ║
 * ║    → useState x2 (alerta, umbral)                             ║
 * ║    → useEffect (detecta si valor > umbral)                    ║
 * ║    → Retorna: { alerta, umbral, cambiarUmbral, ... }          ║
 * ║                                                                ║
 * ║ 3. useDocumentTitle(valor, prefijo, sufijo)                   ║
 * ║    → useEffect (actualiza document.title)                     ║
 * ║    → Limpieza (restaura al desmontar)                         ║
 * ║                                                                ║
 * ║ 4. useEstadisticas(historial)                                 ║
 * ║    → useMemo (cálculos optimizados)                           ║
 * ║    → Retorna: { maximo, minimo, promedio, ... }               ║
 * ║                                                                ║
 * ╚════════════════════════════════════════════════════════════════╝
 */