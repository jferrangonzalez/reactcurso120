'use client';

// =============================================================
// /libro/[id]/page.js — Página de detalle de un libro
// =============================================================
// [id] en el nombre de la carpeta es una RUTA DINÁMICA de Next.js.
// Significa que la URL puede ser /libro/1, /libro/42, /libro/999, etc.
// Next.js nos pasa ese valor como "params.id".
//
// Conceptos nuevos:
// - Rutas dinámicas: [id] captura un valor de la URL
// - useParams: hook para leer los parámetros de la ruta
// - dangerouslySetInnerHTML: para renderizar HTML que viene del API
// =============================================================

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getLibro, getRecomendaciones, getGeneros, getTematicas } from '../../../lib/api';
import DifficultyBadge from '../../../components/DifficultyBadge';
import './page.css';

export default function PaginaDetalleLibro() {
  // "useParams" nos da los parámetros de la URL dinámica
  // Si la URL es /libro/42, params.id será "42"
  const params = useParams();
  const router = useRouter();

  // Estado para los datos del libro
  const [libro, setLibro] = useState(null);
  const [generos, setGeneros] = useState({});
  const [tematicas, setTematicas] = useState({});
  const [recomendaciones, setRecomendaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Efecto: cargar el libro y los datos relacionados al montar
  useEffect(() => {
    async function cargarDatos() {
      setCargando(true);
      setError(null);

      try {
        // Hacemos 3 peticiones en PARALELO con Promise.all
        // Es más rápido que hacer una después de otra
        const [libroData, generosData, tematicasData] = await Promise.all([
          getLibro(params.id),
          getGeneros(),
          getTematicas(),
        ]);

        setLibro(libroData);

        // Convertimos los arrays a mapas { id: nombre } para acceso rápido
        const generosMap = {};
        generosData.forEach((g) => { generosMap[g.id] = g.name; });
        setGeneros(generosMap);

        const tematicasMap = {};
        tematicasData.forEach((t) => { tematicasMap[t.id] = t.name; });
        setTematicas(tematicasMap);

        // Cargar recomendaciones basadas en la temática del libro
        // libroData.tematicas contiene IDs como [7, 8]
        // Necesitamos el NOMBRE de la temática para la API de recomendaciones
        if (libroData.tematicas && libroData.tematicas.length > 0) {
          try {
            const nombreTematica = tematicasMap[libroData.tematicas[0]];
            const recsData = await getRecomendaciones(nombreTematica);
            // La API devuelve { count, results: [...] } — tomamos el array "results"
            const recsFiltradas = (recsData.results || []).filter((r) => r.id !== libroData.id);
            setRecomendaciones(recsFiltradas);
          } catch (recError) {
            // Si fallan las recomendaciones, no es crítico
            console.error('Error cargando recomendaciones:', recError);
          }
        }
      } catch (err) {
        setError('No se pudo cargar el libro. Verifica que existe.');
        console.error('Error:', err);
      } finally {
        setCargando(false);
      }
    }

    cargarDatos();
  }, [params.id]); // Se re-ejecuta si cambia el ID

  // ----- ESTADOS DE CARGA Y ERROR -----

  if (cargando) {
    return (
      <div className="loading">
        <div>
          <div className="spinner"></div>
          <p>Cargando libro...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  if (!libro) {
    return <p className="error-message">Libro no encontrado</p>;
  }

  // ----- PREPARAR DATOS PARA MOSTRAR -----

  // Resolvemos los nombres de géneros y temáticas
  const nombresGeneros = (libro.generos || []).map((id) => generos[id]).filter(Boolean);
  const nombresTematicas = (libro.tematicas || []).map((id) => tematicas[id]).filter(Boolean);

  return (
    <>
      {/* Botón para volver al catálogo */}
      <button className="back-button" onClick={() => router.push('/')}>
        ← Volver al catálogo
      </button>

      {/* Tarjeta de detalle del libro */}
      <article className="book-detail">
        {/* Título — viene como HTML del API, pero aquí es texto plano */}
        <h1 className="book-detail-title">{libro.title.rendered}</h1>

        {/* Autor */}
        <p className="book-detail-author">
          ✍️ {libro.autor || 'Autor desconocido'}
        </p>

        {/* Metadatos: dificultad, géneros, temáticas */}
        <div className="book-detail-meta">
          {/* Dificultad */}
          <div className="book-detail-meta-item">
            <span className="book-detail-meta-label">Dificultad:</span>
            <DifficultyBadge dificultad={libro.dificultad} />
          </div>

          {/* Géneros */}
          {nombresGeneros.length > 0 && (
            <div className="book-detail-meta-item">
              <span className="book-detail-meta-label">Géneros:</span>
              <div className="book-detail-tags">
                {nombresGeneros.map((nombre, i) => (
                  <span key={i} className="book-detail-tag">{nombre}</span>
                ))}
              </div>
            </div>
          )}

          {/* Temáticas */}
          {nombresTematicas.length > 0 && (
            <div className="book-detail-meta-item">
              <span className="book-detail-meta-label">Temáticas:</span>
              <div className="book-detail-tags">
                {nombresTematicas.map((nombre, i) => (
                  <span key={i} className="book-detail-tag theme-tag">{nombre}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sinopsis / Argumento */}
        <div className="book-detail-synopsis">
          <h3>📖 Sinopsis</h3>
          {/*
            dangerouslySetInnerHTML: renderiza HTML crudo.
            Se llama "dangerously" porque insertar HTML sin sanitizar
            puede ser peligroso (ataques XSS). Pero como el contenido
            viene de WordPress (nuestro propio servidor), es seguro.

            IMPORTANTE: Nunca uses esto con datos que vengan del usuario
            sin antes sanitizarlos.
          */}
          <div
            className="book-detail-synopsis-content"
            dangerouslySetInnerHTML={{ __html: libro.content.rendered }}
          />
        </div>
      </article>

      {/* Sección de recomendaciones */}
      {recomendaciones.length > 0 && (
        <section className="recommendations">
          <h2 className="recommendations-title">📚 Libros similares</h2>
          <div className="recommendations-grid">
            {recomendaciones.map((rec) => (
              <article
                key={rec.id}
                className="recommendation-card"
                onClick={() => router.push(`/libro/${rec.id}`)}
              >
                <h4 className="recommendation-card-title">
                  {rec.title.rendered || rec.title}
                </h4>
                <p className="recommendation-card-author">
                  ✍️ {rec.autor || 'Autor desconocido'}
                </p>
                <DifficultyBadge dificultad={rec.dificultad} />
              </article>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
