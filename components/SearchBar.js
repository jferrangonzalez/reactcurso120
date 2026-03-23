'use client';

// =============================================================
// SearchBar.js — Barra de búsqueda de libros
// =============================================================
// Un input de texto con un botón para buscar.
// Cuando el usuario escribe y pulsa Enter (o el botón),
// se ejecuta la función "onSearch" que nos pasa el padre.
// =============================================================

// useState es el hook MÁS IMPORTANTE de React.
// Nos permite guardar datos que pueden CAMBIAR con el tiempo.
// Cuando el dato cambia, React re-renderiza el componente automáticamente.
import { useState } from 'react';

import './SearchBar.css';

// "onSearch" es una función callback que nos pasa el componente padre.
// Cuando el usuario busca, la llamamos con el término de búsqueda.
export default function SearchBar({ onSearch }) {
  // useState devuelve un array con 2 elementos:
  // 1. El valor actual del estado ("termino")
  // 2. La función para actualizar ese valor ("setTermino")
  // El argumento ('') es el valor inicial (un string vacío)
  const [termino, setTermino] = useState('');

  // Esta función se ejecuta cuando el usuario envía el formulario
  const manejarBusqueda = (e) => {
    // preventDefault evita que el formulario recargue la página
    // (que es el comportamiento por defecto de los formularios HTML)
    e.preventDefault();
    onSearch(termino);
  };

  return (
    // Usamos <form> para que Enter también envíe la búsqueda
    <form className="search-bar" onSubmit={manejarBusqueda}>
      <input
        type="text"
        className="search-bar-input"
        placeholder="🔍 Buscar libros por título, autor..."
        // "value" vincula el input al estado. Esto se llama "controlled component".
        value={termino}
        // "onChange" se ejecuta cada vez que el usuario escribe una letra.
        // "e.target.value" es el texto actual del input.
        onChange={(e) => setTermino(e.target.value)}
      />
      <button type="submit" className="search-bar-button">
        Buscar
      </button>
    </form>
  );
}
