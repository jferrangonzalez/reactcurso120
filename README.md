# Biblioteca Digital — Curso de React para Principiantes

## 1. 🎯 ¿Qué es esta aplicación?

¡Bienvenido/a! Esta es tu primera aplicación hecha con **React**, y te va a acompañar durante todo el curso.

La **Biblioteca Digital** es una app que se conecta a una API de WordPress para mostrar un catálogo de libros. Vas a poder buscar libros, filtrarlos por dificultad y género, ver estadísticas, e incluso iniciar sesión con un sistema de autenticación.

**¿Qué vas a aprender construyendo esto?**

- Cómo funciona React (componentes, estado, efectos)
- Cómo consumir una API REST con `fetch`
- Cómo manejar formularios y eventos del usuario
- Cómo funciona la navegación en una app moderna
- CSS puro aplicado a una app real
- Autenticación real con tokens (registro + login + perfil)
- Validación de formularios en el cliente y en el servidor

No te preocupes si ahora mismo no entendés nada de lo que acabo de decir. Para eso estamos acá: para que al final del curso, todo esto te resulte natural.

---

## 2. 🧰 Antes de empezar — Herramientas necesarias

### Node.js — JavaScript fuera del navegador

JavaScript nació para funcionar dentro del navegador (Chrome, Firefox, etc.). **Node.js** es un programa que te permite ejecutar JavaScript en tu computadora, fuera del navegador. Lo necesitamos para poder correr nuestra app en modo desarrollo.

**Cómo instalarlo:**
1. Andá a [https://nodejs.org](https://nodejs.org)
2. Descargá la versión **LTS** (la que dice "Recommended")
3. Instalalo como cualquier programa (siguiente, siguiente, finalizar)

**Cómo verificar que se instaló bien:**

Abrí una terminal (cmd, PowerShell, o la terminal de VS Code) y escribí:

```bash
node -v
```

Si te devuelve algo como `v20.11.0` (o cualquier número), ya está instalado.

### npm — El "App Store" de JavaScript

Cuando instalás Node.js, automáticamente se instala **npm** (Node Package Manager). Pensalo como una tienda de aplicaciones, pero para librerías de JavaScript. ¿Necesitás React? Lo descargás con npm. ¿Necesitás Next.js? También.

**Comandos importantes que vas a usar:**

| Comando | ¿Qué hace? |
|---------|-------------|
| `npm install` | Lee el archivo `package.json` y descarga TODAS las librerías que necesita el proyecto. Es como ir al super con la lista de compras. |
| `npm run dev` | Arranca el servidor de desarrollo. Mientras esté corriendo, podés ver la app en tu navegador. |
| `npm run build` | Crea la versión "de producción" (optimizada para subir a internet). No la vas a necesitar durante el curso. |

**¿Qué es `package.json`?**

Es un archivo JSON que describe tu proyecto. Pensalo como la **lista de compras**: ahí figuran todas las librerías que tu proyecto necesita para funcionar. En nuestro caso:

```json
{
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  }
}
```

Esto dice: "para que esta app funcione, necesito Next.js, React y React DOM".

**¿Qué es `node_modules/`?**

Es la carpeta donde npm descarga todas las librerías. Pesa un montón y **NUNCA se sube a Git**. Si alguien te pasa un proyecto, vos ejecutás `npm install` y npm recrea esa carpeta automáticamente.

### VS Code — El editor de código

Descargalo desde [https://code.visualstudio.com](https://code.visualstudio.com). Es gratuito y el más usado en la industria.

**Extensiones recomendadas (instalalas desde VS Code):**
- **ES7+ React/Redux/React-Native snippets** — Atajos para escribir código React más rápido
- **Auto Rename Tag** — Cuando renombrás una etiqueta HTML de apertura, la de cierre se actualiza sola

### DevTools del navegador — Tu mejor amigo

Abrí las DevTools con `F12` (o clic derecho → "Inspeccionar"). Las pestañas que más vas a usar:

- **Console**: Muestra errores de JavaScript y los `console.log()` que pongas en tu código
- **Network**: Muestra TODAS las peticiones HTTP que hace tu app. Acá vas a ver las llamadas a la API en tiempo real
- **Elements**: Te deja inspeccionar el HTML y CSS de la página

---

## 3. 🚀 Instalación paso a paso

Abrí una terminal y ejecutá estos tres comandos, uno a la vez:

```bash
# 1. Entrá a la carpeta del proyecto
cd c:/www/reactcurso120

# 2. Descargá todas las dependencias (esto crea la carpeta node_modules)
npm install

# 3. Arrancá el servidor de desarrollo
npm run dev
```

**¿Qué hace cada comando?**

1. `cd c:/www/reactcurso120` — Cambia el directorio actual a la carpeta del proyecto
2. `npm install` — Lee `package.json`, descarga React, Next.js y todo lo necesario. Tarda unos segundos la primera vez.
3. `npm run dev` — Arranca el servidor de desarrollo de Next.js

Cuando veas algo así en la terminal:

```
  ▲ Next.js 14.2.x
  - Local:   http://localhost:3000
```

Abrí tu navegador y andá a **http://localhost:3000**. Deberías ver el catálogo de libros.

> **Importante:** Mientras estés trabajando, dejá la terminal abierta con el servidor corriendo. Si la cerrás, la app deja de funcionar.

---

## 4. 📁 Estructura del proyecto — ¿Qué hay en cada archivo?

```
reactcurso120/
├── app/                          ← 📄 Las PÁGINAS de la app
│   ├── globals.css               ← Estilos globales (colores, fuentes, reset)
│   ├── layout.js                 ← Esqueleto HTML + Header (envuelve todas las páginas)
│   ├── page.js                   ← Página principal: catálogo de libros (ruta: /)
│   ├── page.css                  ← Estilos del catálogo
│   ├── estadisticas/
│   │   ├── page.js               ← Página de estadísticas (ruta: /estadisticas)
│   │   └── page.css              ← Estilos de estadísticas
│   ├── libro/
│   │   └── [id]/
│   │       ├── page.js           ← Página de detalle de un libro (ruta: /libro/42)
│   │       └── page.css          ← Estilos del detalle
│   ├── login/
│   │   ├── page.js               ← Página de login (ruta: /login)
│   │   └── page.css              ← Estilos del login
│   └── registro/
│       ├── page.js               ← Página de registro (ruta: /registro)
│       └── page.css              ← Estilos del registro
│
├── components/                   ← 🧩 Componentes REUTILIZABLES
│   ├── Header.js                 ← Barra de navegación superior
│   ├── Header.css
│   ├── BookCard.js               ← Tarjeta de libro (se usa en el catálogo)
│   ├── BookCard.css
│   ├── SearchBar.js              ← Barra de búsqueda
│   ├── SearchBar.css
│   ├── FilterBar.js              ← Filtros por dificultad y género
│   ├── FilterBar.css
│   ├── Pagination.js             ← Botones Anterior/Siguiente (disponible para ejercicios)
│   ├── Pagination.css
│   ├── StatBar.js                ← Barra de gráfico (para estadísticas)
│   ├── StatBar.css
│   ├── DifficultyBadge.js        ← Badge de dificultad (Fácil/Medio/Avanzado)
│   └── DifficultyBadge.css
│
├── lib/                          ← 🔧 Funciones auxiliares
│   └── api.js                    ← TODAS las llamadas a la API centralizadas
│
├── package.json                  ← Lista de dependencias del proyecto
└── next.config.js                ← Configuración de Next.js
```

### Carpeta `app/` — Las páginas (rutas basadas en archivos)

Next.js usa un sistema de **rutas basado en archivos**. Esto significa que la estructura de carpetas DEFINE las URLs de tu app:

| Archivo | URL en el navegador |
|---------|---------------------|
| `app/page.js` | `http://localhost:3000/` |
| `app/estadisticas/page.js` | `http://localhost:3000/estadisticas` |
| `app/login/page.js` | `http://localhost:3000/login` |
| `app/registro/page.js` | `http://localhost:3000/registro` |
| `app/libro/[id]/page.js` | `http://localhost:3000/libro/42` (cualquier número) |

¿Ves el `[id]` entre corchetes? Eso es una **ruta dinámica**. Next.js captura cualquier valor que pongas ahí y te lo pasa como parámetro. Si entrás a `/libro/7`, tu componente recibe `id = "7"`.

### La navegación — `components/Header.js`

El menú que ves arriba en la app (Catálogo, Estadísticas, Login, Registro) vive en `components/Header.js`. Ahí se define un array con los links:

```jsx
const links = [
  { href: '/', label: 'Catálogo' },
  { href: '/estadisticas', label: 'Estadísticas' },
  { href: '/login', label: 'Login' },
  { href: '/registro', label: 'Registro' },
];
```

Cada link usa el componente `<Link>` de Next.js en vez de un `<a>` de HTML normal. ¿Y sabés por qué? Porque `<Link>` hace **navegación del lado del cliente** — cuando hacés clic, Next.js solo carga el contenido nuevo sin recargar toda la página. Es instantáneo. Con un `<a>` normal, el navegador pediría la página entera de nuevo al servidor.

```jsx
import Link from 'next/link';

// En vez de esto (recarga toda la página):
<a href="/estadisticas">Estadísticas</a>

// Usamos esto (navegación instantánea):
<Link href="/estadisticas">Estadísticas</Link>
```

El Header se incluye en `layout.js`, que envuelve TODAS las páginas. Por eso el menú aparece siempre, sin importar en qué página estés. Si querés agregar una página nueva al menú, solo tenés que añadir un objeto más al array de links.

### Carpeta `components/` — Piezas reutilizables

Los componentes son como piezas de LEGO. El `BookCard` se usa dentro de `page.js` del catálogo. El `Header` se usa en `layout.js` y aparece en TODAS las páginas. Si necesitás cambiar cómo se ve el header, lo cambiás en UN solo lugar y se actualiza en toda la app.

### Carpeta `lib/` — Separación de responsabilidades

El archivo `api.js` contiene TODAS las funciones que hablan con el servidor. ¿Por qué no ponemos los `fetch` directamente en las páginas? Porque si mañana cambia la URL de la API, la cambiamos en UN solo archivo en vez de buscarla por toda la app. Esto se llama **separación de responsabilidades** y es un principio fundamental del desarrollo de software.

### `layout.js` — El esqueleto que lo envuelve todo

Pensá en `layout.js` como un **marco de fotos**: el marco (header, estructura HTML) es siempre el mismo, pero la foto (el contenido de cada página) cambia cuando navegás.

```jsx
export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <Header />         {/* Siempre visible */}
        <main>
          <div className="container">
            {children}      {/* Acá se renderiza la página actual */}
          </div>
        </main>
      </body>
    </html>
  );
}
```

---

## 5. 🔑 Conceptos clave de React

### Componentes — Las piezas de LEGO

Un componente en React es una **función de JavaScript que devuelve HTML** (bueno, JSX, que es casi lo mismo). Cada pieza visual de tu app es un componente.

Mirá el componente `DifficultyBadge` de nuestra app. Es el más simple:

```jsx
export default function DifficultyBadge({ dificultad }) {
  if (!dificultad) return null;

  const clase = dificultad
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  return (
    <span className={`badge badge-${clase}`}>
      {dificultad}
    </span>
  );
}
```

Es una función que recibe datos (`dificultad`) y devuelve un pedacito de HTML. Así de simple.

### Props — Los datos que le pasás a un componente

Las **props** (propiedades) son como los **parámetros de una función**. Le pasás datos a un componente hijo para que sepa qué mostrar.

Ejemplo: cuando el catálogo le pasa datos a `BookCard`:

```jsx
{/* En page.js del catálogo: */}
<BookCard
  libro={libro}          {/* Le pasamos el objeto del libro */}
  generos={generosMap}    {/* Le pasamos el mapa de géneros */}
/>
```

Y `BookCard` los recibe así:

```jsx
export default function BookCard({ libro, generos }) {
  // Ahora podemos usar libro.title.rendered, libro.autor, etc.
  return (
    <article className="book-card">
      <h3>{libro.title.rendered}</h3>
      <p>✍️ {libro.autor || 'Autor desconocido'}</p>
    </article>
  );
}
```

### useState — Una caja que recuerda datos

`useState` es el hook más importante de React. Te permite guardar datos que pueden **cambiar con el tiempo**. Cuando el dato cambia, React re-dibuja automáticamente la parte de la pantalla que lo usa.

Del catálogo (`app/page.js`):

```jsx
// useState devuelve un array con 2 cosas:
// 1. El valor actual (libros)
// 2. La función para cambiarlo (setLibros)
const [libros, setLibros] = useState([]);        // Empieza como array vacío
const [cargando, setCargando] = useState(true);   // Empieza como true
const [pagina, setPagina] = useState(1);           // Empieza en 1
```

Cuando llamás a `setLibros(nuevosLibros)`, React sabe que algo cambió y re-renderiza el componente mostrando los nuevos datos. No necesitás manipular el DOM manualmente como hacías con JavaScript puro.

### useEffect — Código que se ejecuta en momentos específicos

`useEffect` te permite ejecutar código cuando el componente aparece en pantalla o cuando algo cambia. El caso más común: **pedir datos a una API**.

Del catálogo (`app/page.js`):

```jsx
// Este efecto se ejecuta cuando cambia "pagina" o "busqueda"
useEffect(() => {
  async function cargarLibros() {
    setCargando(true);
    try {
      const datos = await getLibros(pagina);
      setLibros(datos.libros);
    } catch (err) {
      setError('No se pudieron cargar los libros');
    } finally {
      setCargando(false);
    }
  }

  cargarLibros();
}, [pagina, busqueda]);  // ← "dependencias": ¿cuándo se re-ejecuta?
```

El array `[pagina, busqueda]` al final es clave:
- `[]` vacío = solo se ejecuta UNA vez al montar el componente
- `[pagina]` = se ejecuta cada vez que `pagina` cambie
- `[pagina, busqueda]` = se ejecuta cuando cambie `pagina` O `busqueda`

### JSX — HTML dentro de JavaScript

JSX es la sintaxis que usa React para describir la interfaz. Parece HTML pero vive dentro de JavaScript. La diferencia clave: podés meter **expresiones JavaScript** usando llaves `{}`.

```jsx
return (
  <article className="book-card">
    {/* Esto muestra el título que viene del API */}
    <h3>{libro.title.rendered}</h3>

    {/* Esto evalúa una condición: si no hay autor, muestra "Autor desconocido" */}
    <p>✍️ {libro.autor || 'Autor desconocido'}</p>

    {/* Los estilos dinámicos se pasan como objeto JavaScript */}
    <div style={{ width: `${porcentaje}%` }} />
  </article>
);
```

> **Ojo:** En JSX se usa `className` en vez de `class` (porque `class` es una palabra reservada en JavaScript).

### Eventos — Respondiendo a acciones del usuario

React maneja los eventos de forma similar a HTML, pero en camelCase:

```jsx
// onClick — cuando hacen clic en la tarjeta
<article className="book-card" onClick={irAlDetalle}>

// onSubmit — cuando envían un formulario
<form onSubmit={manejarBusqueda}>

// onChange — cada vez que escriben una letra en el input
<input onChange={(e) => setTermino(e.target.value)} />
```

Del `SearchBar`:

```jsx
const manejarBusqueda = (e) => {
  e.preventDefault();  // Evita que el formulario recargue la página
  onSearch(termino);   // Llama a la función que nos pasó el padre
};
```

### Renderizado condicional — Mostrar u ocultar cosas

En React podés mostrar cosas según condiciones usando `&&` y el operador ternario `? :`.

Del catálogo (`app/page.js`):

```jsx
{/* Con && : muestra el spinner SOLO si cargando es true */}
{cargando && (
  <div className="loading">
    <div className="spinner"></div>
    <p>Cargando libros...</p>
  </div>
)}

{/* Con ternario: muestra una cosa u otra según el estado */}
{enviando ? 'Iniciando sesión...' : 'Iniciar sesión'}

{/* Combinando condiciones */}
{!cargando && !error && librosFiltrados.length === 0 && (
  <div className="no-results">
    <p>No se encontraron libros</p>
  </div>
)}
```

### Listas — Renderizar múltiples elementos con `.map()`

`.map()` es el método de arrays que vas a usar TODO el tiempo en React. Convierte un array de datos en un array de componentes:

```jsx
{/* Convierte cada libro del array en un <BookCard> */}
{librosFiltrados.map((libro) => (
  <BookCard
    key={libro.id}     {/* "key" es OBLIGATORIO — React lo necesita internamente */}
    libro={libro}
    generos={generosMap}
  />
))}
```

> **¿Por qué `key`?** React necesita un identificador único para cada elemento de una lista. Así puede saber qué elementos cambiaron, se agregaron o se eliminaron, y actualizar solo lo necesario.

---

## 6. 🌐 La API — Endpoints disponibles

Nuestra app se comunica con una API REST de WordPress. Pensá en la API como un **mozo de restaurante**: vos le pedís lo que querés (un endpoint) y él te trae los datos (la respuesta JSON).

**URL Base:** `https://formacion.databasespain.com/libros/wp-json`

### Lectura (públicos, sin autenticación)

Estos endpoints son de solo lectura. Cualquiera puede acceder sin necesidad de loguearse.

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/wp/v2/libros?per_page=100` | Todos los libros (nuestra app carga los 100) |
| GET | `/wp/v2/libros?per_page=5&page=2` | Paginación manual: 5 por página, página 2 |
| GET | `/wp/v2/libros/<id>` | Un libro específico por su ID |
| GET | `/biblioteca/v1/search?q=murakami` | Buscar libros por título o autor |
| GET | `/biblioteca/v1/recommend?tematica=Identidad&dificultad=Fácil` | Recomendaciones por temática y/o dificultad |
| GET | `/biblioteca/v1/stats` | Estadísticas generales de la biblioteca |
| GET | `/wp/v2/generos` | Lista de géneros literarios |
| GET | `/wp/v2/tematicas` | Lista de temáticas |

**Ejemplo — Obtener todos los libros:**

```javascript
const respuesta = await fetch(
  'https://formacion.databasespain.com/libros/wp-json/wp/v2/libros'
);
const libros = await respuesta.json();
console.log(libros); // Array de objetos, cada uno es un libro
```

**Ejemplo — Buscar libros:**

```javascript
const respuesta = await fetch(
  'https://formacion.databasespain.com/libros/wp-json/biblioteca/v1/search?q=murakami'
);
const resultados = await respuesta.json();
```

### Autenticación y registro (sistema real)

La API tiene un sistema de autenticación REAL que crea usuarios en WordPress. También mantiene unas credenciales demo para prácticas rápidas.

| Método | Endpoint | Body / Headers | Descripción |
|--------|----------|----------------|-------------|
| POST | `/biblioteca/v1/auth/register` | Body: `{"username":"...","email":"...","password":"...","nombre":"..."}` | Registrar usuario nuevo |
| POST | `/biblioteca/v1/auth/login` | Body: `{"username":"...","password":"..."}` | Iniciar sesión (devuelve token) |
| GET | `/biblioteca/v1/auth/verify` | Header: `Authorization: Bearer <token>` | Verificar si un token es válido |
| GET | `/biblioteca/v1/auth/me` | Header: `Authorization: Bearer <token>` | Obtener perfil del usuario autenticado |

**Credenciales demo (para prácticas rápidas):**
- Usuario: `alumno`
- Contraseña: `formacion2025`

**Ejemplo — Registro de usuario:**

```javascript
const respuesta = await fetch(
  'https://formacion.databasespain.com/libros/wp-json/biblioteca/v1/auth/register',
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'mi_usuario',
      email: 'mi@email.com',
      password: 'miPassword123',
      nombre: 'Mi Nombre',
    }),
  }
);

const datos = await respuesta.json();
// datos.success === true si se creó correctamente
// datos.message === "Usuario registrado correctamente"
```

**Ejemplo — Login y uso del token:**

```javascript
// 1. Hacemos login
const respuesta = await fetch(
  'https://formacion.databasespain.com/libros/wp-json/biblioteca/v1/auth/login',
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'mi_usuario',
      password: 'miPassword123',
    }),
  }
);

const datos = await respuesta.json();
// datos.token — el token para autenticarse
// datos.user — nombre del usuario
// datos.email — email del usuario
// datos.role — rol en WordPress (subscriber, etc.)

// 2. Guardamos el token
localStorage.setItem('biblioteca_token', datos.token);

// 3. Usamos el token para obtener nuestro perfil
const perfil = await fetch(
  'https://formacion.databasespain.com/libros/wp-json/biblioteca/v1/auth/me',
  {
    headers: { Authorization: `Bearer ${datos.token}` },
  }
);
const miPerfil = await perfil.json();
```

**Validaciones del registro (el servidor las verifica):**
- Username: mínimo 3 caracteres, no puede estar en uso
- Email: formato válido, no puede estar en uso
- Password: mínimo 6 caracteres

### Escritura (requieren token)

Para crear, editar o borrar libros necesitás enviar el token en el header.

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/wp/v2/libros` | Crear un nuevo libro |
| PUT | `/wp/v2/libros/<id>` | Editar un libro existente |
| DELETE | `/wp/v2/libros/<id>` | Borrar un libro |

**Ejemplo — Crear un libro nuevo (con autenticación):**

```javascript
const token = localStorage.getItem('biblioteca_token');

const respuesta = await fetch(
  'https://formacion.databasespain.com/libros/wp-json/wp/v2/libros',
  {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({
      title: 'Mi Libro de Prueba',
      content: 'Esta es la sinopsis de mi libro.',
      autor: 'Tu Nombre',
      dificultad: 'Fácil',
      status: 'publish',
    }),
  }
);

const libroCreado = await respuesta.json();
console.log('Libro creado con ID:', libroCreado.id);
```

---

## 7. 🎨 Entendiendo el CSS de la aplicación

No usamos ningún framework CSS (ni Tailwind, ni Bootstrap). Todo es **CSS puro** para que entiendas exactamente qué está pasando.

### Variables CSS — Tu paleta de colores centralizada

Abrí `app/globals.css`. Al principio vas a ver un bloque `:root` con variables CSS. Son como "constantes" que definís una vez y usás en toda la app:

```css
:root {
  --color-primary: #6c5ce7;        /* Violeta — color principal */
  --color-primary-dark: #5a4bd1;   /* Violeta oscuro — para hover */
  --color-bg: #f8f9fa;             /* Gris muy claro — fondo */
  --color-bg-card: #ffffff;        /* Blanco — fondo de tarjetas */
  --color-facil: #00b894;          /* Verde — dificultad fácil */
  --color-medio: #fdcb6e;          /* Amarillo — dificultad media */
  --color-avanzado: #e17055;       /* Naranja — dificultad avanzada */
}
```

Se usan así en cualquier archivo CSS:

```css
.header {
  background-color: var(--color-bg-header);
  color: var(--color-text-inverse);
}
```

**¿Querés cambiar el color principal de toda la app?** Cambiá `--color-primary` y listo. Se actualiza en todos lados automáticamente.

### Responsive design — Que se vea bien en cualquier pantalla

En `globals.css` vas a encontrar media queries que adaptan los tamaños según el dispositivo:

```css
/* En pantallas chicas (celulares), achicamos los títulos */
@media (max-width: 640px) {
  h1 { font-size: var(--font-size-2xl); }
  h2 { font-size: var(--font-size-xl); }
}
```

El grid de tarjetas del catálogo probablemente use algo similar: 3 columnas en desktop, 2 en tablet, 1 en celular.

### Efecto hover en las tarjetas

Las tarjetas de libros tienen un efecto cuando pasás el mouse por encima. Esto se logra con `transform` y `transition` en CSS:

```css
.book-card {
  transition: transform 250ms ease, box-shadow 250ms ease;
}

.book-card:hover {
  transform: translateY(-4px);       /* Sube 4px */
  box-shadow: 0 8px 24px rgba(0,0,0,0.12);  /* Sombra más grande */
}
```

### Desafío: Personalizá los colores

Abrí `app/globals.css`, buscá el bloque `:root` y cambiá los colores principales. Por ejemplo, para un tema azul:

```css
--color-primary: #0984e3;
--color-primary-dark: #0767b3;
--color-primary-light: #74b9ff;
```

Guardá el archivo y mirá cómo cambia toda la app al instante.

---

## 8. 📚 Plan de clases — 15 horas

### Bloque 1: Fundamentos (5 horas)

**Sesión 1 (2.5h) — "Hola React"**
- ¿Qué problema resuelve React? ¿Por qué no alcanza con HTML/CSS/JS puro?
- Instalar Node.js, clonar el proyecto, ejecutar `npm install` y `npm run dev`
- Explorar la app funcionando en el navegador
- Anatomía de un componente: es una función que devuelve JSX
- Leer juntos `DifficultyBadge.js` (el componente más simple)
- Experimento: modificar textos y ver cómo se actualiza en vivo (hot reload)

**Sesión 2 (2.5h) — "Props y composición"**
- ¿Qué son las props? Analogía: parámetros de función
- Leer juntos `BookCard.js`: cómo recibe `libro` y `generos`
- Crear un componente nuevo desde cero (por ejemplo, un `Footer`)
- CSS en React: un archivo `.css` por componente
- Desafío: modificar `BookCard` para que muestre un dato extra del libro

### Bloque 2: Interactividad (5 horas)

**Sesión 3 (2.5h) — "Estado y eventos"**
- `useState`: el concepto de "estado" en React
- Leer juntos `SearchBar.js`: input controlado + evento onSubmit
- Leer juntos los filtros en `page.js`: cómo `dificultadActiva` filtra los libros
- Ejercicio: crear un nuevo filtro (por ejemplo, por autor o año)
- DevTools: inspeccionar el estado con `console.log`

**Sesión 4 (2.5h) — "Efectos y API"**
- `useEffect`: ejecutar código cuando algo pasa
- ¿Qué es una API REST? ¿Qué es `fetch`?
- DevTools → pestaña Network: ver las peticiones al servidor en tiempo real
- Leer juntos `lib/api.js`: cómo centralizamos las llamadas
- Ejercicio: crear una página nueva que consuma un endpoint diferente (por ejemplo, recomendaciones)

### Bloque 3: Proyecto y Ampliación (5 horas)

**Sesión 5 (2.5h) — "Autenticación y formularios"**
- Leer juntos `registro/page.js`: formulario con validación en cliente
- Leer juntos `login/page.js`: formulario controlado, POST, tokens, localStorage
- ¿Qué es un token? ¿Cómo funciona la autenticación Bearer?
- El flujo completo: registro → login → obtener perfil → usar token para escribir
- Ejercicio: crear un formulario para añadir un libro nuevo (POST al API con token)

**Sesión 6 (2.5h) — "Proyecto libre"**
- Cada alumno elige una mejora para la app (ver sección de ideas abajo)
- Tiempo de desarrollo con asistencia del profesor
- Presentación de cada proyecto al resto de la clase
- Cierre: ¿qué aprendimos? ¿Qué sigue?

---

## 9. 💡 Ideas para ampliar la aplicación

### Nivel Fácil

1. **Cambiar la paleta de colores** — Modificá las variables CSS en `globals.css` para darle tu estilo
2. **Añadir un favicon y logo personalizado** — Reemplazá el emoji del header por una imagen
3. **Mostrar el total de libros en el header** — Pasá el dato desde la página principal al Header
4. **Animaciones CSS más elaboradas** — Agregá transiciones al cambiar de página o al aplicar filtros

### Nivel Medio

5. **Página "Mis Favoritos"** — Usá `localStorage` para guardar libros favoritos y mostrarlos en una página nueva
6. **Filtro por temática** — Cargá las temáticas del API y agregá una tercera fila de filtros en `FilterBar`
7. **Componente "Libro Aleatorio"** — Un botón que muestre un libro random de la colección
8. **Modo oscuro** — Creá un set alternativo de variables CSS y un toggle para cambiar entre temas
9. **Formulario para crear libros** — Usá el endpoint POST con el token para agregar libros nuevos

### Nivel Avanzado

10. **Sistema de reseñas** — Que los usuarios puedan dejar comentarios en los libros
11. **Infinite scroll** — Reemplazá la paginación por carga automática al hacer scroll
12. **Quiz "¿Qué libro debería leer?"** — Una serie de preguntas que recomiendan libros según las respuestas
13. **Internacionalización (i18n)** — Que la app funcione en español e inglés
14. **Deploy en Vercel** — Subí tu app a [vercel.com](https://vercel.com) (gratis) y compartila con el mundo

---

## 10. 📖 Recursos para seguir aprendiendo

- **[react.dev](https://react.dev)** — La documentación oficial de React. Tiene un tutorial interactivo excelente.
- **[nextjs.org/docs](https://nextjs.org/docs)** — Documentación de Next.js, el framework que usamos.
- **[MDN Web Docs](https://developer.mozilla.org/es/)** — La referencia definitiva de HTML, CSS y JavaScript. En español.
- **[freeCodeCamp](https://www.freecodecamp.org/espanol/)** — Cursos gratuitos y en español.
- **[Midudev](https://www.youtube.com/@midudev)** (YouTube) — Contenido excelente sobre React y desarrollo web en español.
- **[Fernando Herrera](https://www.youtube.com/@FernandoHerreraA)** (YouTube) — Cursos muy completos de React y más.
- **[Gentleman Programming](https://www.youtube.com/@GentlemanProgramming)** (YouTube) — Arquitectura, buenas prácticas, contenido avanzado en español.

---

## 11. ❓ Glosario

| Término | ¿Qué es? |
|---------|-----------|
| **API** | Application Programming Interface. Un contrato que define cómo dos programas se comunican entre sí. |
| **REST** | Un estilo de diseño de APIs que usa URLs y métodos HTTP (GET, POST, PUT, DELETE). |
| **JSON** | JavaScript Object Notation. Un formato de texto para intercambiar datos: `{"nombre": "Juan", "edad": 25}`. |
| **fetch** | Función nativa de JavaScript para hacer peticiones HTTP (pedir o enviar datos a un servidor). |
| **async/await** | Sintaxis de JavaScript para manejar operaciones que tardan (como pedir datos a un servidor). `await` dice "esperá a que esto termine antes de seguir". |
| **Componente** | Una función de React que devuelve JSX. Es un pedazo reutilizable de la interfaz. |
| **Props** | Datos que un componente padre le pasa a un componente hijo. Son de solo lectura. |
| **Estado (state)** | Datos internos de un componente que pueden cambiar. Cuando cambian, React re-renderiza. |
| **Hook** | Funciones especiales de React que empiezan con `use` (como `useState`, `useEffect`). Te dan "superpoderes". |
| **Endpoint** | Una URL específica de una API que hace algo concreto. Por ejemplo, `/wp/v2/libros` devuelve los libros. |
| **CORS** | Cross-Origin Resource Sharing. Un mecanismo de seguridad del navegador que controla qué sitios pueden pedir datos a qué servidores. |
| **Token** | Un texto secreto que demuestra que estás autenticado. Se envía en los headers de las peticiones. |
| **Registro** | Proceso de crear una cuenta nueva enviando datos al servidor (username, email, password). |
| **Validación** | Verificar que los datos del usuario son correctos ANTES de enviarlos al servidor (validación en cliente) y en el servidor (validación en backend). |
| **localStorage** | Almacenamiento del navegador que persiste aunque cierres la pestaña. Guarda datos como pares clave-valor. |
| **npm** | Node Package Manager. El gestor de paquetes de JavaScript. Descarga e instala librerías. |
| **Node.js** | Un entorno que permite ejecutar JavaScript fuera del navegador (en tu computadora o en un servidor). |
| **JSX** | Una extensión de JavaScript que te permite escribir "HTML" dentro de funciones. React lo transforma a JavaScript puro. |
| **DOM** | Document Object Model. La representación en memoria de la página HTML que el navegador construye. React lo manipula por vos de forma eficiente. |

---

## 12. 🆘 Problemas comunes

### "npm install no funciona"

Primero verificá que Node.js esté instalado:

```bash
node -v
npm -v
```

Si no devuelve un número de versión, instalá Node.js desde [nodejs.org](https://nodejs.org). Si ya está instalado, probá borrar `node_modules` y el archivo `package-lock.json`, y volver a ejecutar `npm install`.

### "Error de CORS"

CORS es un mecanismo de seguridad del navegador. Cuando tu app en `localhost:3000` intenta pedir datos a `formacion.databasespain.com`, el navegador pregunta: "¿Este servidor permite que le pidan datos desde otro dominio?". Nuestra API ya tiene CORS configurado para aceptar peticiones desde cualquier origen, así que no deberías tener este problema. Si lo tenés, verificá que la URL de la API esté bien escrita.

### "Cannot read property of undefined"

Este es el error más común en React. Significa que estás intentando acceder a una propiedad de algo que todavía no existe. Ejemplo: `libro.title.rendered` cuando `libro` es `null` (porque la API todavía no respondió).

La solución es siempre la misma: **verificar que el dato existe antes de usarlo**. En nuestra app lo hacemos con estados de carga:

```jsx
// Mientras cargamos, no mostramos los datos
if (cargando) return <p>Cargando...</p>;

// Ahora sí podemos usar "libro" tranquilos
return <h1>{libro.title.rendered}</h1>;
```

### "La página está en blanco"

1. Abrí las DevTools (`F12`) y mirá la pestaña **Console**. Si hay un error en rojo, leelo. Generalmente dice exactamente qué pasó y en qué línea.
2. Mirá la pestaña **Network**: ¿están saliendo las peticiones al API? ¿Devuelven 200 (éxito) o algún error?

### "Mis cambios no aparecen"

Next.js tiene **hot reload**: cuando guardás un archivo, la página se actualiza sola. Si no se actualiza:

1. Verificá que guardaste el archivo (`Ctrl + S`)
2. Probá un **hard refresh** en el navegador: `Ctrl + Shift + R`
3. Si nada funciona, frená el servidor (`Ctrl + C` en la terminal) y volvé a ejecutar `npm run dev`

### "El servidor dice 'Error al obtener los libros'"

El servidor de la API puede estar temporalmente caído o inaccesible. Probá abrir esta URL directamente en el navegador:

```
https://formacion.databasespain.com/libros/wp-json/wp/v2/libros
```

Si te muestra un JSON con datos de libros, la API funciona. Si no, el problema es del servidor y hay que esperar a que vuelva.

---

> **Recordá:** Todos los programadores se trabaron alguna vez con un error que parecía imposible. La diferencia entre un principiante y un profesional no es que el profesional no tenga errores: es que sabe buscarlos y resolverlos. Cada error que resolvés te hace mejor desarrollador/a. ¡Dale para adelante!
