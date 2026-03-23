/** @type {import('next').NextConfig} */

// Configuración mínima de Next.js
// No usamos Tailwind ni ningún framework CSS — solo CSS puro
const nextConfig = {
  // Permitir imágenes desde el dominio de WordPress si las necesitamos
  images: {
    domains: ['formacion.databasespain.com'],
  },
};

module.exports = nextConfig;
