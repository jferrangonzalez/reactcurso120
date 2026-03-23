// =============================================================
// layout.js — Layout raíz de la aplicación
// =============================================================
// Este archivo envuelve TODAS las páginas de la app.
// Es como el "esqueleto" HTML que comparten todas las páginas.
//
// Aquí ponemos:
// - El <html> y <body>
// - Los estilos globales (globals.css)
// - El Header que aparece en todas las páginas
// =============================================================

// Importamos los estilos globales — se aplican a TODA la app
import './globals.css';

// Importamos el componente Header
import Header from '../components/Header';

// "metadata" es una exportación especial de Next.js
// Define el título y descripción de la página (lo que ves en la pestaña del navegador)
export const metadata = {
  title: 'Biblioteca Digital — Catálogo de Libros',
  description: 'Aplicación de práctica React para aprender a consumir APIs REST de WordPress',
};

// El layout recibe "children" que son las páginas que se renderizan dentro
// Es como un marco de foto: el marco (layout) es siempre el mismo,
// pero la foto (children/página) cambia al navegar
export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        {/* El Header aparece en TODAS las páginas */}
        <Header />

        {/* "main" contiene el contenido de cada página */}
        <main>
          <div className="container">
            {/* "children" es la página actual (/, /login, /estadisticas, etc.) */}
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
