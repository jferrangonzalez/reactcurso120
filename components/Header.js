'use client';

// =============================================================
// Header.js — Barra de navegación superior
// =============================================================
// Este componente se muestra en TODAS las páginas de la app.
// Contiene el logo y los links de navegación.
// =============================================================

// "usePathname" es un hook de Next.js que nos dice en qué URL estamos
// Lo usamos para marcar como "activo" el link de la página actual
import { usePathname } from 'next/navigation';

// "Link" es un componente de Next.js para navegar entre páginas
// Es mejor que usar <a> porque no recarga toda la página
import Link from 'next/link';

// Importamos los estilos CSS de este componente
import './Header.css';

// Un componente en React es una FUNCIÓN que devuelve JSX (HTML mejorado)
export default function Header() {
  // Obtenemos la URL actual (por ejemplo: "/", "/login", "/estadisticas")
  const pathname = usePathname();

  // Definimos los links de navegación como un array de objetos
  // Así es más fácil agregar o quitar links sin tocar el JSX
  const links = [
    { href: '/', label: 'Catálogo' },
    { href: '/estadisticas', label: 'Estadísticas' },
    { href: '/login', label: 'Login' },
    { href: '/registro', label: 'Registro' },
  ];

  // Todo lo que esté dentro de "return" es lo que se muestra en pantalla
  return (
    <header className="header">
      <div className="header-content">
        {/* Logo con enlace a la página principal */}
        <Link href="/" className="header-logo">
          <span className="header-logo-icon">📚</span>
          <span>Biblioteca Digital</span>
        </Link>

        {/* Navegación — usamos <nav> para semántica */}
        <nav className="header-nav">
          {/*
            .map() recorre el array de links y crea un <Link> por cada uno.
            "key" es obligatorio cuando renderizamos listas en React.
            Le ayuda a React a saber qué elementos cambiaron.
          */}
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`header-nav-link ${pathname === link.href ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
