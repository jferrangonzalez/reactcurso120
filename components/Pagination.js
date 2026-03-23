'use client';

// =============================================================
// Pagination.js — Botones de Anterior / Siguiente página
// =============================================================
// Permite navegar entre las páginas de resultados.
// Muestra: botón Anterior | "Página X de Y" | botón Siguiente
// =============================================================

import './Pagination.css';

export default function Pagination({ paginaActual, totalPaginas, onPageChange }) {
  // Si solo hay una página o menos, no mostramos paginación
  if (totalPaginas <= 1) return null;

  return (
    <div className="pagination">
      {/* Botón Anterior — deshabilitado si estamos en la primera página */}
      <button
        className="pagination-button"
        disabled={paginaActual <= 1}
        onClick={() => onPageChange(paginaActual - 1)}
      >
        ← Anterior
      </button>

      {/* Indicador: "Página 1 de 5" */}
      <span className="pagination-info">
        Página {paginaActual} de {totalPaginas}
      </span>

      {/* Botón Siguiente — deshabilitado si estamos en la última página */}
      <button
        className="pagination-button"
        disabled={paginaActual >= totalPaginas}
        onClick={() => onPageChange(paginaActual + 1)}
      >
        Siguiente →
      </button>
    </div>
  );
}
