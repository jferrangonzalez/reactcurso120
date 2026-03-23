'use client';

// =============================================================
// DifficultyBadge.js — Insignia de dificultad con color
// =============================================================
// Muestra un badge con el nivel de dificultad del libro.
// El color cambia según si es Fácil (verde), Medio (amarillo)
// o Avanzado (rojo).
// =============================================================

import './DifficultyBadge.css';

// Las "props" son datos que el componente padre le pasa al hijo.
// Aquí recibimos "dificultad" que puede ser "Fácil", "Medio" o "Avanzado".
export default function DifficultyBadge({ dificultad }) {
  // Si no hay dificultad, no renderizamos nada
  if (!dificultad) return null;

  // Convertimos la dificultad a minúsculas y sin tildes para la clase CSS
  // "Fácil" → "facil", "Medio" → "medio", "Avanzado" → "avanzado"
  const clase = dificultad
    .toLowerCase()
    .normalize('NFD')                    // Separa las tildes de las letras
    .replace(/[\u0300-\u036f]/g, '');    // Elimina las tildes

  return (
    <span className={`badge badge-${clase}`}>
      {dificultad}
    </span>
  );
}
