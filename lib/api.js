// =============================================================
// api.js — Funciones para comunicarnos con la API de WordPress
// =============================================================
// Aquí centralizamos TODAS las llamadas a la API.
// Así, si la URL cambia, solo la cambiamos en UN lugar.
// =============================================================

// La URL base de nuestra API de WordPress
const API_BASE = 'https://formacion.databasespain.com/libros/wp-json';

// ---------------------------------------------------------------
// LIBROS
// ---------------------------------------------------------------

/**
 * Obtener la lista de libros con paginación.
 *
 * "fetch" es la función nativa de JavaScript para hacer peticiones HTTP.
 * Es como pedirle datos a un servidor.
 *
 * Devolvemos tanto los libros como la info de paginación
 * (total de libros y total de páginas) que viene en los headers.
 */
export async function getLibros(page = 1, perPage = 12) {
  // Construimos la URL con los parámetros de paginación
  const url = `${API_BASE}/wp/v2/libros?per_page=${perPage}&page=${page}`;

  // "await" hace que esperemos a que el servidor responda
  const respuesta = await fetch(url);

  // Si el servidor responde con error, lanzamos una excepción
  if (!respuesta.ok) {
    throw new Error('Error al obtener los libros');
  }

  // Extraemos los datos JSON del cuerpo de la respuesta
  const libros = await respuesta.json();

  // Los headers nos dicen cuántos libros hay en total y cuántas páginas
  const total = parseInt(respuesta.headers.get('X-WP-Total') || '0');
  const totalPaginas = parseInt(respuesta.headers.get('X-WP-TotalPages') || '1');

  // Devolvemos un objeto con toda la información que necesitamos
  return {
    libros,
    total,
    totalPaginas,
  };
}

/**
 * Obtener los datos de UN solo libro por su ID.
 */
export async function getLibro(id) {
  const respuesta = await fetch(`${API_BASE}/wp/v2/libros/${id}`);

  if (!respuesta.ok) {
    throw new Error(`Error al obtener el libro con id ${id}`);
  }

  return respuesta.json();
}

// ---------------------------------------------------------------
// BÚSQUEDA
// ---------------------------------------------------------------

/**
 * Buscar libros por término de búsqueda.
 *
 * "encodeURIComponent" convierte caracteres especiales (espacios, tildes, etc.)
 * a un formato seguro para URLs. Por ejemplo: "ciencia ficción" → "ciencia%20ficci%C3%B3n"
 */
export async function searchLibros(query) {
  const respuesta = await fetch(
    `${API_BASE}/biblioteca/v1/search?q=${encodeURIComponent(query)}`
  );

  if (!respuesta.ok) {
    throw new Error('Error al buscar libros');
  }

  return respuesta.json();
}

// ---------------------------------------------------------------
// RECOMENDACIONES
// ---------------------------------------------------------------

/**
 * Obtener libros recomendados según temática y/o dificultad.
 * El servidor nos devuelve hasta 5 libros similares.
 */
export async function getRecomendaciones(tematica, dificultad) {
  // Construimos los parámetros de búsqueda dinámicamente
  const params = new URLSearchParams();
  if (tematica) params.append('tematica', tematica);
  if (dificultad) params.append('dificultad', dificultad);

  const respuesta = await fetch(
    `${API_BASE}/biblioteca/v1/recommend?${params.toString()}`
  );

  if (!respuesta.ok) {
    throw new Error('Error al obtener recomendaciones');
  }

  return respuesta.json();
}

// ---------------------------------------------------------------
// ESTADÍSTICAS
// ---------------------------------------------------------------

/**
 * Obtener las estadísticas generales de la biblioteca.
 * Libros por dificultad, por género, por temática, etc.
 */
export async function getEstadisticas() {
  const respuesta = await fetch(`${API_BASE}/biblioteca/v1/stats`);

  if (!respuesta.ok) {
    throw new Error('Error al obtener estadísticas');
  }

  return respuesta.json();
}

// ---------------------------------------------------------------
// TAXONOMÍAS (Géneros y Temáticas)
// ---------------------------------------------------------------

/**
 * Obtener la lista de géneros literarios.
 * En WordPress, los géneros son una "taxonomía personalizada".
 */
export async function getGeneros() {
  const respuesta = await fetch(`${API_BASE}/wp/v2/generos?per_page=100`);

  if (!respuesta.ok) {
    throw new Error('Error al obtener géneros');
  }

  return respuesta.json();
}

/**
 * Obtener la lista de temáticas.
 */
export async function getTematicas() {
  const respuesta = await fetch(`${API_BASE}/wp/v2/tematicas?per_page=100`);

  if (!respuesta.ok) {
    throw new Error('Error al obtener temáticas');
  }

  return respuesta.json();
}

// ---------------------------------------------------------------
// AUTENTICACIÓN
// ---------------------------------------------------------------

/**
 * Iniciar sesión enviando usuario y contraseña.
 *
 * Aquí usamos el método POST (en vez de GET) porque estamos ENVIANDO datos.
 * - GET = pedir datos al servidor
 * - POST = enviar datos al servidor
 *
 * El body se envía en formato JSON, por eso ponemos el header "Content-Type".
 */
export async function login(username, password) {
  const respuesta = await fetch(`${API_BASE}/biblioteca/v1/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    // JSON.stringify convierte un objeto JavaScript a texto JSON
    body: JSON.stringify({ username, password }),
  });

  if (!respuesta.ok) {
    throw new Error('Credenciales incorrectas');
  }

  return respuesta.json();
}

/**
 * Verificar si un token es válido.
 *
 * Enviamos el token en el header "Authorization" con el prefijo "Bearer".
 * Este es un patrón muy común en APIs: "Bearer" + espacio + token.
 */
export async function verificarToken(token) {
  const respuesta = await fetch(`${API_BASE}/biblioteca/v1/auth/verify`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!respuesta.ok) {
    throw new Error('Token no válido');
  }

  return respuesta.json();
}

// ---------------------------------------------------------------
// REGISTRO
// ---------------------------------------------------------------

/**
 * Registrar un nuevo usuario.
 *
 * Enviamos los datos del formulario al servidor para crear una cuenta.
 * Si todo va bien, el servidor crea el usuario en WordPress.
 */
export async function registrarUsuario(username, email, password, nombre) {
  const respuesta = await fetch(`${API_BASE}/biblioteca/v1/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, email, password, nombre }),
  });

  const datos = await respuesta.json();

  if (!respuesta.ok) {
    // Lanzamos el mensaje de error que viene del servidor
    throw new Error(datos.message || 'Error al registrar usuario');
  }

  return datos;
}

/**
 * Obtener el perfil del usuario autenticado.
 */
export async function obtenerPerfil(token) {
  const respuesta = await fetch(`${API_BASE}/biblioteca/v1/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!respuesta.ok) {
    throw new Error('No se pudo obtener el perfil');
  }

  return respuesta.json();
}
