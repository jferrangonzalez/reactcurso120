'use client';

// =============================================================
// /estadisticas/page.js — Dashboard de estadísticas
// =============================================================
// Muestra datos de la biblioteca en formato visual:
// - Tarjetas resumen (total libros, géneros, etc.)
// - Gráficos de barras hechos con CSS puro
//
// Concepto nuevo:
// - Renderizado condicional encadenado: mostrar diferentes cosas
//   según si estamos cargando, hay error, o hay datos.
// =============================================================

import { useState, useEffect } from 'react';
import { getEstadisticas } from '../../lib/api';
import StatBar from '../../components/StatBar';
import './page.css';

// Array de colores para las barras (se rotan cíclicamente)
const COLORES = ['purple', 'green', 'blue', 'red', 'yellow', 'pink', 'teal'];

export default function PaginaEstadisticas() {
  const [stats, setStats] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Cargar estadísticas al montar
  useEffect(() => {
    async function cargar() {
      try {
        const datos = await getEstadisticas();
        setStats(datos);
      } catch (err) {
        setError('No se pudieron cargar las estadísticas');
        console.error('Error:', err);
      } finally {
        setCargando(false);
      }
    }

    cargar();
  }, []);

  // --- Estados de carga y error ---
  if (cargando) {
    return (
      <div className="loading">
        <div>
          <div className="spinner"></div>
          <p>Cargando estadísticas...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  if (!stats) {
    return <p className="error-message">No hay datos disponibles</p>;
  }

  // --- Preparar datos ---
  // Encontramos el valor máximo para escalar las barras proporcionalmente
  // "por_dificultad", "por_genero" y "por_tematica" son objetos { nombre: cantidad }
  const porDificultad = stats.by_difficulty || {};
  const porGenero = stats.by_genre || {};
  const porTematica = stats.by_theme || {};

  // Math.max(...valores) nos da el valor más alto del array
  // Object.values() convierte un objeto { a: 1, b: 2 } en [1, 2]
  const maxDificultad = Math.max(...Object.values(porDificultad), 1);
  const maxGenero = Math.max(...Object.values(porGenero), 1);
  const maxTematica = Math.max(...Object.values(porTematica), 1);

  return (
    <>
      {/* Cabecera */}
      <section className="stats-header">
        <h1 className="stats-title">📊 Estadísticas</h1>
        <p className="stats-subtitle">
          Datos y métricas de la biblioteca
        </p>
      </section>

      {/* Tarjetas resumen */}
      <div className="stats-summary">
        <div className="stats-summary-card">
          <div className="stats-summary-number">{stats.total || 0}</div>
          <div className="stats-summary-label">Total Libros</div>
        </div>
        <div className="stats-summary-card">
          <div className="stats-summary-number">
            {Object.keys(porGenero).length}
          </div>
          <div className="stats-summary-label">Géneros</div>
        </div>
        <div className="stats-summary-card">
          <div className="stats-summary-number">
            {Object.keys(porTematica).length}
          </div>
          <div className="stats-summary-label">Temáticas</div>
        </div>
        <div className="stats-summary-card">
          <div className="stats-summary-number">
            {Object.keys(porDificultad).length}
          </div>
          <div className="stats-summary-label">Niveles</div>
        </div>
      </div>

      {/* Gráficos en grid de 2 columnas */}
      <div className="stats-grid">
        {/* Gráfico: Libros por dificultad */}
        <section className="stats-section">
          <h2 className="stats-section-title">📈 Por dificultad</h2>
          {/*
            Object.entries() convierte { "Fácil": 10, "Medio": 5 }
            en [["Fácil", 10], ["Medio", 5]]
            Así podemos recorrerlo con .map()
          */}
          {Object.entries(porDificultad).map(([nombre, cantidad], index) => {
            // Elegimos color según la dificultad
            const color = nombre === 'Fácil' ? 'green' :
                          nombre === 'Medio' ? 'yellow' : 'red';
            return (
              <StatBar
                key={nombre}
                label={nombre}
                value={cantidad}
                maxValue={maxDificultad}
                color={color}
              />
            );
          })}
        </section>

        {/* Gráfico: Libros por género */}
        <section className="stats-section">
          <h2 className="stats-section-title">📚 Por género</h2>
          {Object.entries(porGenero).map(([nombre, cantidad], index) => (
            <StatBar
              key={nombre}
              label={nombre}
              value={cantidad}
              maxValue={maxGenero}
              color={COLORES[index % COLORES.length]}
            />
          ))}
        </section>
      </div>

      {/* Gráfico: Libros por temática (ancho completo) */}
      <section className="stats-section">
        <h2 className="stats-section-title">🏷️ Por temática</h2>
        {Object.entries(porTematica).map(([nombre, cantidad], index) => (
          <StatBar
            key={nombre}
            label={nombre}
            value={cantidad}
            maxValue={maxTematica}
            color={COLORES[index % COLORES.length]}
          />
        ))}
      </section>
    </>
  );
}
