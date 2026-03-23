'use client';

// =============================================================
// /registro/page.js — Página de registro de usuario
// =============================================================
// Esta página enseña cómo crear un formulario de registro con:
// 1. Inputs controlados (el estado de React maneja los valores)
// 2. Validación del lado del cliente ANTES de enviar
// 3. Manejo de errores del servidor (usuario duplicado, etc.)
// 4. Estados de carga para mejorar la experiencia del usuario
//
// Conceptos nuevos:
// - Validación de formularios en React
// - Errores inline por campo
// - Feedback visual (loading, success, error)
// =============================================================

import { useState } from 'react';
import Link from 'next/link';
import { registrarUsuario } from '../../lib/api';
import './page.css';

export default function PaginaRegistro() {
  // -----------------------------------------------------------
  // Estado del formulario
  // -----------------------------------------------------------
  // Cada campo del formulario tiene su propio estado.
  // Esto se llama "controlled inputs": React controla el valor de cada input.
  const [nombre, setNombre] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmarPassword, setConfirmarPassword] = useState('');

  // Estado para los errores de validación de cada campo
  // Usamos un objeto donde cada clave es el nombre del campo
  const [errores, setErrores] = useState({});

  // Estado general de la página
  const [enviando, setEnviando] = useState(false);
  const [mensaje, setMensaje] = useState(null); // { texto, tipo: 'success' | 'error' }

  // -----------------------------------------------------------
  // Validación del lado del cliente
  // -----------------------------------------------------------
  // Validamos ANTES de enviar al servidor para dar feedback rápido.
  // Esto NO reemplaza la validación del servidor (siempre hay que validar en ambos lados).
  const validarFormulario = () => {
    const nuevosErrores = {};

    // Nombre: requerido
    if (!nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es obligatorio';
    }

    // Username: mínimo 3 caracteres
    if (!username.trim()) {
      nuevosErrores.username = 'El nombre de usuario es obligatorio';
    } else if (username.trim().length < 3) {
      nuevosErrores.username = 'El nombre de usuario debe tener al menos 3 caracteres';
    }

    // Email: formato básico (contiene @ y un punto después)
    if (!email.trim()) {
      nuevosErrores.email = 'El email es obligatorio';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nuevosErrores.email = 'El email no tiene un formato válido';
    }

    // Password: mínimo 6 caracteres
    if (!password) {
      nuevosErrores.password = 'La contraseña es obligatoria';
    } else if (password.length < 6) {
      nuevosErrores.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    // Confirmar password: debe coincidir
    if (!confirmarPassword) {
      nuevosErrores.confirmarPassword = 'Confirmá tu contraseña';
    } else if (password !== confirmarPassword) {
      nuevosErrores.confirmarPassword = 'Las contraseñas no coinciden';
    }

    // Guardamos los errores en el estado para mostrarlos en la UI
    setErrores(nuevosErrores);

    // Si el objeto de errores está vacío, la validación pasó
    return Object.keys(nuevosErrores).length === 0;
  };

  // -----------------------------------------------------------
  // Envío del formulario
  // -----------------------------------------------------------
  const manejarRegistro = async (e) => {
    // Evitamos que el formulario recargue la página (comportamiento por defecto del navegador)
    e.preventDefault();

    // Limpiamos mensajes anteriores
    setMensaje(null);

    // Primero validamos. Si hay errores, no enviamos nada.
    if (!validarFormulario()) {
      return;
    }

    // Activamos el estado de carga
    setEnviando(true);

    try {
      // Enviamos los datos al servidor
      await registrarUsuario(username.trim(), email.trim(), password, nombre.trim());

      // Si llegamos acá, el registro fue exitoso
      setMensaje({
        texto: '¡Cuenta creada! Ahora podés iniciar sesión.',
        tipo: 'success',
      });

      // Limpiamos el formulario
      setNombre('');
      setUsername('');
      setEmail('');
      setPassword('');
      setConfirmarPassword('');
      setErrores({});
    } catch (err) {
      // Error del servidor (ej: "El nombre de usuario ya existe")
      setMensaje({
        texto: err.message || 'Error al registrar usuario. Intentá de nuevo.',
        tipo: 'error',
      });
    } finally {
      // Desactivamos el estado de carga pase lo que pase
      setEnviando(false);
    }
  };

  return (
    <div className="registro-page">
      {/* Cabecera */}
      <section className="registro-header">
        <h1 className="registro-title">📝 Registro</h1>
        <p className="registro-subtitle">
          Creá tu cuenta para acceder a la biblioteca
        </p>
      </section>

      {/* Tarjeta del formulario */}
      <div className="registro-card">
        <form className="registro-form" onSubmit={manejarRegistro}>

          {/* Campo: Nombre (nombre para mostrar) */}
          <div className="form-group">
            <label htmlFor="nombre" className="form-label">
              Nombre completo
            </label>
            <input
              id="nombre"
              type="text"
              className={`form-input ${errores.nombre ? 'form-input-error' : ''}`}
              placeholder="Ej: Juan Pérez"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
            {/* Mostramos el error inline debajo del campo */}
            {errores.nombre && (
              <span className="field-error">{errores.nombre}</span>
            )}
          </div>

          {/* Campo: Nombre de usuario */}
          <div className="form-group">
            <label htmlFor="username" className="form-label">
              Nombre de usuario
            </label>
            <input
              id="username"
              type="text"
              className={`form-input ${errores.username ? 'form-input-error' : ''}`}
              placeholder="Ej: juanperez"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            {errores.username && (
              <span className="field-error">{errores.username}</span>
            )}
          </div>

          {/* Campo: Email */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              id="email"
              type="email"
              className={`form-input ${errores.email ? 'form-input-error' : ''}`}
              placeholder="Ej: juan@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errores.email && (
              <span className="field-error">{errores.email}</span>
            )}
          </div>

          {/* Campo: Contraseña */}
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              className={`form-input ${errores.password ? 'form-input-error' : ''}`}
              placeholder="Mínimo 6 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {errores.password && (
              <span className="field-error">{errores.password}</span>
            )}
          </div>

          {/* Campo: Confirmar contraseña */}
          <div className="form-group">
            <label htmlFor="confirmarPassword" className="form-label">
              Confirmar contraseña
            </label>
            <input
              id="confirmarPassword"
              type="password"
              className={`form-input ${errores.confirmarPassword ? 'form-input-error' : ''}`}
              placeholder="Repetí tu contraseña"
              value={confirmarPassword}
              onChange={(e) => setConfirmarPassword(e.target.value)}
            />
            {errores.confirmarPassword && (
              <span className="field-error">{errores.confirmarPassword}</span>
            )}
          </div>

          {/* Mensaje general de éxito o error */}
          {mensaje && (
            <div className={`registro-message ${mensaje.tipo}`}>
              {mensaje.texto}
              {/* Si el registro fue exitoso, mostramos link al login */}
              {mensaje.tipo === 'success' && (
                <div className="registro-success-link">
                  <Link href="/login">Ir a iniciar sesión →</Link>
                </div>
              )}
            </div>
          )}

          {/* Botón de envío */}
          <button
            type="submit"
            className="registro-button"
            disabled={enviando}
          >
            {/* Cambiamos el texto del botón mientras se envía */}
            {enviando ? 'Creando cuenta...' : 'Crear cuenta'}
          </button>
        </form>

        {/* Link al login para usuarios que ya tienen cuenta */}
        <p className="registro-login-link">
          ¿Ya tenés cuenta?{' '}
          <Link href="/login">Iniciá sesión acá</Link>
        </p>
      </div>
    </div>
  );
}
