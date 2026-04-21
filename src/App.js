import React, { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import logo from './WIN_20260304_09_07_38_Pro.jpg';
import './App.css';
import DownloadCenter from './documentos';
import MetodologiasInterface from './metodologias';

function App() {
  const [vistaActual, setVistaActual] = useState('inicio');
  const [usuario, setUsuario] = useState(null);

  // Navegación a parciales
  if (vistaActual === 'documentos') {
    return <DownloadCenter onBack={() => setVistaActual('inicio')} />;
  }
  if (vistaActual === 'metodologias') {
    return <MetodologiasInterface onBack={() => setVistaActual('inicio')} />;
  }

  // Si ya inició sesión, mostrar pantalla Parcial 3
  if (usuario) {
    return (
      <div className="App">
        <header className="App-header">
          <img src={logo} className="App-logo" alt="logo" />
          <h1>Bienvenida, {usuario.name}</h1>
          <h2>EVALUACIÓN PARCIAL 3</h2>
          <a
            className="App-link"
            href="/docs/proyecto_final.docx"
            download="proyecto_final.docx"
          >
            DESCARGAR DOCUMENTO ERS DEL PROYECTO
          </a>
          <a
            className="App-link"
            href="https://utd-team-analisisydiseno5bis.atlassian.net/jira/software/projects/LEP/boards/34?atlOrigin=eyJpIjoiYTEzM2EzZGQ0M2JmNGE3N2FmZjU5NGIwNDg4MmIwM2EiLCJwIjoiaiJ9"
            target="_blank"
            rel="noreferrer"
          >
            TABLERO JIRA PROYECTO
          </a>
          <a
            className="App-link"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setUsuario(null);
            }}
          >
            CERRAR SESIÓN PARCIAL 3
          </a>
        </header>
      </div>
    );
  }

  // Pantalla principal
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>ANÁLISIS Y DISEÑO DE SOFTWARE</h1>
        <p>Alumna: Soria Muñoz Bibiana Paola</p>
        <a
          className="App-link"
          href="https://www.linkedin.com/in/bibiana-paola-soria-mu%C3%B1oz-4069203a4/?authuser=0"
          target="_blank"
          rel="noopener noreferrer"
        >
          ENLACE A LINKEDIN PROFILE
        </a>
        <a
          className="App-link"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setVistaActual('documentos');
          }}
        >
          DOCUMENTACIÓN PARCIAL 1
        </a>
        <a
          className="App-link"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setVistaActual('metodologias');
          }}
        >
          DOCUMENTACIÓN PARCIAL 2
        </a>

        {/* Botón de Google abajo de todo */}
        <div style={{ marginTop: '20px' }}>
          <GoogleLogin
            onSuccess={(credentialResponse) => {
              const user = jwtDecode(credentialResponse.credential);
              setUsuario(user);
            }}
            onError={() => console.log('Error al iniciar sesión')}
          />
        </div>
      </header>
    </div>
  );
}

export default App;