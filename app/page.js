'use client';

// =============================================================
// page.js — Página principal: Catálogo de Libros
// =============================================================
// Esta es la página que se ve al entrar a la app (ruta "/").
//
// Conceptos de React que usamos aquí:
// - useState: para guardar datos que cambian (libros, filtros)
// - useEffect: para ejecutar código cuando el componente se monta
// - Renderizado condicional: mostrar cosas según el estado
// - Composición: usar componentes dentro de otros componentes
// - .filter(): filtrar arrays en el cliente sin pedir de nuevo al servidor
// =============================================================

import { useState, useEffect } from 'react';
import { getLibros, searchLibros, getGeneros } from '../lib/api';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import './page.css';

export default function PaginaCatalogo() {
  // ----- ESTADO -----
  // Cada useState crea una "variable reactiva":
  // cuando cambia su valor, React re-dibuja la parte del componente que la usa.

  // Lista COMPLETA de libros (los 100, se cargan una sola vez)
  const [libros, setLibros] = useState([]);

  // Géneros cargados del API (para los filtros y las tarjetas)
  const [generos, setGeneros] = useState([]);

  // Mapa de id → nombre de género (para las tarjetas)
  const [generosMap, setGenerosMap] = useState({});

  // Filtros activos
  const [dificultadActiva, setDificultadActiva] = useState('Todos');
  const [generoActivo, setGeneroActivo] = useState(null);

  // Término de búsqueda (filtra en el cliente, sin pedir al servidor)
  const [busqueda, setBusqueda] = useState('');

  // Estados de carga y error
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // ----- EFECTOS -----
  // useEffect ejecuta código DESPUÉS de que el componente se renderiza.
  // El array de dependencias [] al final controla CUÁNDO se ejecuta:
  // - [] vacío = solo al montar (una vez al cargar la página)
  // - [variable] = cada vez que "variable" cambie
  // - sin array = en cada render (¡cuidado, casi nunca se usa!)

  // Efecto: Cargar TODOS los libros y géneros una sola vez al montar
  useEffect(() => {
    async function cargarDatos() {
      setCargando(true);
      setError(null);

      try {
        // Hacemos las dos peticiones EN PARALELO con Promise.all
        // Es más rápido que hacerlas una después de otra
        const [datosLibros, datosGeneros] = await Promise.all([
          getLibros(1, 100), // per_page=100 para traer todos de una vez
          getGeneros(),
        ]);

        setLibros(datosLibros.libros);

        setGeneros(datosGeneros);

        // Creamos un mapa { id: nombre } para acceso rápido
        const mapa = {};
        datosGeneros.forEach((g) => {
          mapa[g.id] = g.name;
        });
        setGenerosMap(mapa);
      } catch (err) {
        setError('No se pudieron cargar los libros. ¿Está disponible el servidor?');
        console.error('Error:', err);
      } finally {
        // "finally" se ejecuta siempre, haya error o no
        setCargando(false);
      }
    }

    cargarDatos();
  }, []); // [] = solo se ejecuta UNA vez al montar

  // ----- FUNCIONES DE EVENTO -----
  // Estas funciones se ejecutan cuando el usuario interactúa

  // Cuando el usuario busca algo
  const manejarBusqueda = (termino) => {
    setBusqueda(termino);
  };

  // Cuando cambia el filtro de dificultad
  const manejarDificultad = (dificultad) => {
    setDificultadActiva(dificultad);
  };

  // Cuando cambia el filtro de género
  const manejarGenero = (generoId) => {
    setGeneroActivo(generoId);
  };

  // ----- FILTRADO -----
  // Filtramos los libros EN EL CLIENTE (sin pedir al servidor de nuevo).
  // .filter() crea un nuevo array con solo los elementos que cumplen la condición.
  // Cada vez que cambia un filtro, React vuelve a ejecutar esto automáticamente.
  const librosFiltrados = libros.filter((libro) => {
    // Filtro de búsqueda: buscamos en título y autor
    if (busqueda) {
      const termino = busqueda.toLowerCase();
      const titulo = (libro.title.rendered || '').toLowerCase();
      const autor = (libro.autor || '').toLowerCase();
      if (!titulo.includes(termino) && !autor.includes(termino)) {
        return false;
      }
    }

    // Filtro de dificultad
    if (dificultadActiva !== 'Todos' && libro.dificultad !== dificultadActiva) {
      return false;
    }

    // Filtro de género
    if (generoActivo !== null && !(libro.generos || []).includes(generoActivo)) {
      return false;
    }

    return true;
  });

  // ----- RENDERIZADO -----
  // Lo que devolvemos es lo que se ve en pantalla

  return (
    <>
      {/* Cabecera de la página */}
      <section className="catalog-header">
        <h1 className="catalog-title">📚 Catálogo de Libros</h1>
        <p className="catalog-subtitle">
          Explora nuestra colección de libros digitales
        </p>
      </section>

      {/* Barra de búsqueda */}
      <SearchBar onSearch={manejarBusqueda} />

      {/* Filtros de dificultad y género */}
      <FilterBar
        dificultadActiva={dificultadActiva}
        onDificultadChange={manejarDificultad}
        generoActivo={generoActivo}
        onGeneroChange={manejarGenero}
        generos={generos}
      />

      {/* Contador de resultados */}
      {!cargando && (
        <p className="results-count">
          Mostrando {librosFiltrados.length} de {libros.length} libros
          {busqueda && ` · Buscando "${busqueda}"`}
        </p>
      )}

      {/* Estado de carga — se muestra mientras esperamos al API */}
      {cargando && (
        <div className="loading">
          <div>
            <div className="spinner"></div>
            <p>Cargando libros...</p>
          </div>
        </div>
      )}

      {/* Mensaje de error */}
      {error && <p className="error-message">{error}</p>}

      {/* Grid de tarjetas de libros */}
      {!cargando && !error && librosFiltrados.length > 0 && (
        <div className="books-grid">
          {/*
            .map() convierte cada libro del array en un componente <BookCard>.
            "key" es obligatorio: React lo usa internamente para optimizar
            los re-renderizados. Debe ser único por cada elemento.
          */}
          {librosFiltrados.map((libro) => (
            <BookCard
              key={libro.id}
              libro={libro}
              generos={generosMap}
            />
          ))}
        </div>
      )}

      {/* Mensaje cuando no hay resultados */}
      {!cargando && !error && librosFiltrados.length === 0 && (
        <div className="no-results">
          <div className="no-results-icon">🔍</div>
          <p className="no-results-text">No se encontraron libros</p>
          <p className="no-results-hint">
            Prueba con otros filtros o términos de búsqueda
          </p>
        </div>
      )}
    </>
  );
}
