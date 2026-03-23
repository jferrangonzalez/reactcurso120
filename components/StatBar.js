'use client';

// =============================================================
// StatBar.js — Barra de gráfico hecha con CSS puro
// =============================================================
// En vez de usar una librería de gráficos (como Chart.js),
// creamos barras con CSS. Mucho más simple para principiantes.
//
// La barra se rellena según el porcentaje que le pasemos.
// Por ejemplo: si hay 10 libros de 50 totales → 20% de ancho.
// =============================================================

import './StatBar.css';

export default function StatBar({ label, value, maxValue, color = 'purple' }) {
  // Calculamos el porcentaje para el ancho de la barra
  // Math.round redondea al entero más cercano
  const porcentaje = maxValue > 0 ? Math.round((value / maxValue) * 100) : 0;

  return (
    <div className="stat-bar-container">
      {/* Header: nombre del ítem y cantidad */}
      <div className="stat-bar-header">
        <span className="stat-bar-label">{label}</span>
        <span className="stat-bar-value">{value}</span>
      </div>

      {/* La barra visual */}
      <div className="stat-bar-track">
        {/*
          El "style" inline nos permite poner un CSS dinámico.
          El ancho depende del porcentaje calculado.
          Esto no se puede hacer solo con clases CSS porque
          el porcentaje cambia según los datos.
        */}
        <div
          className={`stat-bar-fill color-${color}`}
          style={{ width: `${porcentaje}%` }}
        />
      </div>
    </div>
  );
}
