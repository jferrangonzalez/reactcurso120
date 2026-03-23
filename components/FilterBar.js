'use client';

// =============================================================
// FilterBar.js — Botones de filtro por dificultad y género
// =============================================================
// Muestra dos filas de botones:
// 1. Filtrar por dificultad: Todos, Fácil, Medio, Avanzado
// 2. Filtrar por género: los que vengan del API
//
// Cuando el usuario hace clic en un filtro, le avisamos al padre
// para que filtre los resultados.
// =============================================================

import './FilterBar.css';

export default function FilterBar({
  dificultadActiva,      // La dificultad seleccionada actualmente
  onDificultadChange,    // Función callback cuando cambia la dificultad
  generoActivo,          // El género seleccionado actualmente
  onGeneroChange,        // Función callback cuando cambia el género
  generos,               // Array de géneros disponibles [{id, name}, ...]
}) {
  // Opciones de dificultad (la primera es "todos", sin filtro)
  const dificultades = ['Todos', 'Fácil', 'Medio', 'Avanzado'];

  return (
    <div className="filter-bar">
      {/* Filtro por dificultad */}
      <div className="filter-bar-section">
        <span className="filter-bar-label">Dificultad</span>
        <div className="filter-bar-buttons">
          {dificultades.map((dif) => {
            // Calculamos la clase CSS del botón
            const claseExtra = dif === 'Todos' ? '' :
              `filter-button-${dif.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')}`;

            return (
              <button
                key={dif}
                className={`filter-button ${claseExtra} ${dificultadActiva === dif ? 'active' : ''}`}
                onClick={() => onDificultadChange(dif)}
              >
                {dif}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtro por género — solo se muestra si hay géneros cargados */}
      {generos.length > 0 && (
        <div className="filter-bar-section">
          <span className="filter-bar-label">Género</span>
          <div className="filter-bar-buttons">
            {/* Botón "Todos" para quitar el filtro de género */}
            <button
              className={`filter-button ${generoActivo === null ? 'active' : ''}`}
              onClick={() => onGeneroChange(null)}
            >
              Todos
            </button>

            {/* Un botón por cada género */}
            {generos.map((genero) => (
              <button
                key={genero.id}
                className={`filter-button ${generoActivo === genero.id ? 'active' : ''}`}
                onClick={() => onGeneroChange(genero.id)}
              >
                {genero.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
