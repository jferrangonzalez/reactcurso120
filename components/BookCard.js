'use client';

// =============================================================
// BookCard.js — Tarjeta de libro para el catálogo
// =============================================================
// Muestra la información resumida de un libro en forma de tarjeta.
// Al hacer clic, navega a la página de detalle del libro.
// =============================================================

// "useRouter" nos permite navegar a otras páginas programáticamente
// (es decir, desde código JavaScript, no solo con links)
import { useRouter } from 'next/navigation';
import DifficultyBadge from './DifficultyBadge';
import './BookCard.css';

// Este componente recibe las props: libro (los datos) y generos (nombres de los géneros)
export default function BookCard({ libro, generos }) {
  const router = useRouter();

  // Función que se ejecuta al hacer clic en la tarjeta
  const irAlDetalle = () => {
    // router.push() nos lleva a otra página sin recargar
    router.push(`/libro/${libro.id}`);
  };

  // Resolvemos los nombres de los géneros a partir de los IDs
  // libro.generos contiene IDs como [4, 5] y "generos" es un objeto { 4: "Novela", 5: "Fantasía" }
  const nombresGeneros = (libro.generos || [])
    .map((id) => generos[id])
    .filter(Boolean); // filter(Boolean) elimina valores undefined/null

  return (
    // "article" es más semántico que "div" para una tarjeta de contenido
    // "onClick" ejecuta la función cuando hacemos clic
    <article className="book-card" onClick={irAlDetalle}>
      {/* Título del libro — viene del API como libro.title.rendered */}
      <h3 className="book-card-title">{libro.title.rendered}</h3>

      {/* Autor */}
      <p className="book-card-author">
        ✍️ {libro.autor || 'Autor desconocido'}
      </p>

      {/* Pie de la tarjeta: badge de dificultad y géneros */}
      <div className="book-card-footer">
        <DifficultyBadge dificultad={libro.dificultad} />

        {/* Lista de géneros como tags */}
        <div className="book-card-genres">
          {nombresGeneros.map((nombre, index) => (
            <span key={index} className="book-card-genre-tag">
              {nombre}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
