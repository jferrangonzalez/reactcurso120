'use client';

// =============================================================
// /login/page.js — Página de autenticación (práctica)
// =============================================================
// Esta página enseña cómo funciona la autenticación básica:
// 1. El usuario envía sus credenciales (POST)
// 2. El servidor devuelve un token
// 3. Guardamos el token en localStorage
// 4. Usamos el token para hacer peticiones autenticadas
//
// Conceptos nuevos:
// - Formularios controlados en React
// - localStorage: almacenamiento del navegador
// - Autenticación con tokens (Bearer)
// =============================================================

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { login, verificarToken, obtenerPerfil } from '../../lib/api';
import './page.css';

export default function PaginaLogin() {
  // Estado del formulario
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Estado de autenticación
  const [token, setToken] = useState(null);
  const [enviando, setEnviando] = useState(false);

  // Datos del usuario autenticado (email, rol, etc.)
  const [datosUsuario, setDatosUsuario] = useState(null);
  // Perfil completo obtenido del endpoint /auth/me
  const [perfil, setPerfil] = useState(null);

  // Mensajes para el usuario
  const [mensaje, setMensaje] = useState(null);      // { texto, tipo: 'success' | 'error' }
  const [verificacion, setVerificacion] = useState(null); // resultado de verificar token

  // Al montar: verificar si ya hay un token guardado en localStorage
  useEffect(() => {
    // localStorage es un almacenamiento del navegador que persiste
    // aunque cierres la pestaña. Guarda datos como texto (key-value).
    const tokenGuardado = localStorage.getItem('biblioteca_token');
    if (tokenGuardado) {
      setToken(tokenGuardado);
      // Recuperamos también los datos del usuario que guardamos antes
      const datosGuardados = localStorage.getItem('biblioteca_usuario');
      if (datosGuardados) {
        try {
          setDatosUsuario(JSON.parse(datosGuardados));
        } catch {
          // Si los datos están corruptos, los ignoramos
        }
      }
    }
  }, []);

  // Función que maneja el envío del formulario de login
  const manejarLogin = async (e) => {
    // Evitamos que el formulario recargue la página
    e.preventDefault();

    // Limpiamos mensajes anteriores
    setMensaje(null);
    setVerificacion(null);
    setEnviando(true);

    try {
      // Enviamos las credenciales al servidor
      const respuesta = await login(username, password);

      // Si todo sale bien, guardamos el token
      const nuevoToken = respuesta.token;
      setToken(nuevoToken);

      // Guardamos en localStorage para que persista
      localStorage.setItem('biblioteca_token', nuevoToken);

      // Guardamos los datos adicionales del usuario (email, rol, user_id)
      const usuario = {
        user: respuesta.user,
        user_id: respuesta.user_id,
        email: respuesta.email,
        role: respuesta.role,
      };
      setDatosUsuario(usuario);
      localStorage.setItem('biblioteca_usuario', JSON.stringify(usuario));

      setMensaje({
        texto: '¡Login exitoso! Token guardado correctamente.',
        tipo: 'success',
      });

      // Limpiamos el formulario
      setUsername('');
      setPassword('');
    } catch (err) {
      setMensaje({
        texto: 'Error: credenciales incorrectas. Inténtalo de nuevo.',
        tipo: 'error',
      });
    } finally {
      setEnviando(false);
    }
  };

  // Función para verificar si el token sigue siendo válido
  const manejarVerificar = async () => {
    setVerificacion(null);

    try {
      const resultado = await verificarToken(token);
      setVerificacion({
        valido: true,
        datos: resultado,
      });
    } catch (err) {
      setVerificacion({
        valido: false,
        mensaje: 'El token no es válido o ha expirado.',
      });
    }
  };

  // Función para obtener el perfil completo del usuario autenticado
  const manejarObtenerPerfil = async () => {
    setPerfil(null);
    try {
      const datosPerfil = await obtenerPerfil(token);
      setPerfil({ ok: true, datos: datosPerfil });
    } catch {
      setPerfil({ ok: false, mensaje: 'No se pudo obtener el perfil.' });
    }
  };

  // Función para cerrar sesión
  const manejarLogout = () => {
    // Eliminamos el token del estado y de localStorage
    setToken(null);
    setDatosUsuario(null);
    setPerfil(null);
    localStorage.removeItem('biblioteca_token');
    localStorage.removeItem('biblioteca_usuario');
    setMensaje(null);
    setVerificacion(null);
  };

  return (
    <div className="login-page">
      {/* Cabecera */}
      <section className="login-header">
        <h1 className="login-title">🔐 Login</h1>
        <p className="login-subtitle">
          Practica la autenticación con una API REST
        </p>
      </section>

      {/* Formulario de login — solo se muestra si NO tenemos token */}
      {!token && (
        <div className="login-card">
          <form className="login-form" onSubmit={manejarLogin}>
            {/* Campo: Usuario */}
            <div className="form-group">
              <label htmlFor="username" className="form-label">
                Usuario
              </label>
              {/*
                Este es un "controlled input": su valor viene del estado de React.
                Cada tecla que pulsa el usuario:
                1. Dispara onChange
                2. onChange actualiza el estado con setUsername
                3. React re-renderiza el input con el nuevo valor
              */}
              <input
                id="username"
                type="text"
                className="form-input"
                placeholder="Escribe tu usuario"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            {/* Campo: Contraseña */}
            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                className="form-input"
                placeholder="Escribe tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* Pista con las credenciales para los alumnos */}
            <p className="form-hint">
              💡 <strong>Pista:</strong> usuario <code>alumno</code>, contraseña <code>formacion2025</code>
            </p>

            {/* Mensaje de éxito o error */}
            {mensaje && (
              <div className={`login-message ${mensaje.tipo}`}>
                {mensaje.texto}
              </div>
            )}

            {/* Botón de envío */}
            <button
              type="submit"
              className="login-button"
              disabled={enviando}
            >
              {/* Mostramos texto diferente mientras se envía */}
              {enviando ? 'Iniciando sesión...' : 'Iniciar sesión'}
            </button>
          </form>

          {/* Link al registro para usuarios que no tienen cuenta */}
          <p className="login-registro-link">
            ¿No tenés cuenta?{' '}
            <Link href="/registro">Registrate acá</Link>
          </p>
        </div>
      )}

      {/* Sección de perfil — se muestra DESPUÉS del login exitoso */}
      {token && (
        <section className="profile-section">
          <div className="profile-card">
            <h2 className="profile-title">👤 Sesión activa</h2>

            {/* Info del token y datos del usuario */}
            <div className="profile-info">
              <div className="profile-info-row">
                <span className="profile-info-label">Estado:</span>
                <span className="profile-info-value">✅ Autenticado</span>
              </div>
              {datosUsuario && datosUsuario.user && (
                <div className="profile-info-row">
                  <span className="profile-info-label">Usuario:</span>
                  <span className="profile-info-value">{datosUsuario.user}</span>
                </div>
              )}
              {datosUsuario && datosUsuario.email && (
                <div className="profile-info-row">
                  <span className="profile-info-label">Email:</span>
                  <span className="profile-info-value">{datosUsuario.email}</span>
                </div>
              )}
              {datosUsuario && datosUsuario.role && (
                <div className="profile-info-row">
                  <span className="profile-info-label">Rol:</span>
                  <span className="profile-info-value">{datosUsuario.role}</span>
                </div>
              )}
              <div className="profile-info-row">
                <span className="profile-info-label">Token:</span>
                <span className="profile-info-value">{token}</span>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="profile-actions">
              <button className="verify-button" onClick={manejarVerificar}>
                🔍 Verificar token
              </button>
              <button className="verify-button" onClick={manejarObtenerPerfil}>
                👤 Ver mi perfil
              </button>
              <button className="logout-button" onClick={manejarLogout}>
                🚪 Cerrar sesión
              </button>
            </div>

            {/* Resultado de la verificación */}
            {verificacion && (
              <div className={`verify-result ${verificacion.valido ? 'valid' : 'invalid'}`}>
                {verificacion.valido
                  ? `✅ Token válido. ${JSON.stringify(verificacion.datos)}`
                  : `❌ ${verificacion.mensaje}`}
              </div>
            )}

            {/* Resultado de obtener perfil */}
            {perfil && (
              <div className={`verify-result ${perfil.ok ? 'valid' : 'invalid'}`}>
                {perfil.ok
                  ? `👤 Perfil: ${JSON.stringify(perfil.datos)}`
                  : `❌ ${perfil.mensaje}`}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
