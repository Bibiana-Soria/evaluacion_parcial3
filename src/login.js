import React, { useState } from 'react';
import { GoogleLogin, googleLogout } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import logo from './WIN_20260304_09_07_38_Pro.jpg';
import './App.css';
import DownloadCenter from './documentos';
import MetodologiasInterface from './metodologias';

function App() {
  const [vistaActual, setVistaActual] = useState('inicio');
  const [usuario, setUsuario] = useState(null);

  const handleLoginExito = (credentialResponse) => {
    const decoded = jwtDecode(credentialResponse.credential);
    setUsuario(decoded);
  };

  const handleLogout = () => {
    googleLogout();
    setUsuario(null);
  };

  if (vistaActual === 'documentos') {
    return <DownloadCenter onBack={() => setVistaActual('inicio')} />;
  }
  if (vistaActual === 'metodologias') {
    return <MetodologiasInterface onBack={() => setVistaActual('inicio')} />;
  }

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>Alumna: Soria Muñoz Bibiana Paola</p>

       <a
        
          className="App-link"
          href="https://www.linkedin.com/in/bibiana-paola-soria-mu%C3%B1oz-4069203a4/?authuser=0"
          target="_blank"
          rel="noopener noreferrer"
        >
          Enlace a Linkedin Profile
        </a>
        <a
          className="App-link"
          href="#"
          onClick={(e) => { e.preventDefault(); setVistaActual('documentos'); }}
        >
          Documentación Parcial 1
        </a>
        <a
          className="App-link"
          href="#"
          onClick={(e) => { e.preventDefault(); setVistaActual('metodologias'); }}
        >
          Documentación Parcial 2
        </a>

        {!usuario ? (
          <div style={{ marginTop: '16px' }}>
            <GoogleLogin
              onSuccess={handleLoginExito}
              onError={() => console.log('Error al iniciar sesión')}
              text="signin_with"
              shape="rectangular"
              locale="es"
            />
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '16px' }}>
            <img
              src={usuario.picture}
              alt="perfil"
              style={{ borderRadius: '50%', width: '36px', height: '36px' }}
            />
            <span style={{ fontSize: '14px', color: '#61dafb' }}>{usuario.name}</span>
            <button
              onClick={handleLogout}
              style={{
                fontSize: '12px',
                cursor: 'pointer',
                padding: '4px 10px',
                borderRadius: '4px',
                border: '1px solid #61dafb',
                background: 'transparent',
                color: '#61dafb',
              }}
            >
              Cerrar sesión
            </button>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;