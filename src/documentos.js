import React from 'react';

const DownloadCenter = ({ onBack }) => {
  // 1. Agregamos el nombre del archivo correspondiente a cada botón
  // Asegúrate de que estos nombres coincidan con tus archivos en public/docs/
  const buttons = [
    { text: "COMANDOS BÁSICOS DE REACT", color: "#0d6efd", file: "COMANDOS.pdf"},
    { text: "ISO / ESTANDAR IEEE", color: "#198754", file: "ieee.pdf" },
    { text: "REQUERIMIENTOS FUNCIONALES Y NO FUNCIONALES", color: "#212529", file: "requisitos.pdf" },
    { text: "CÓDIGO PYTHON ALGORITMO SHA-256", color: "#212529", file: "hash_256.pdf" },
  ];

  // 2. Función para gestionar la descarga
  const handleDownload = (fileName) => {
    const fileUrl = `${process.env.PUBLIC_URL}/docs/${fileName}`;
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = fileName; // Esto fuerza la descarga en lugar de solo abrirlo
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const styles = {
    overlay: { backgroundColor: '#1a1c20', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', fontFamily: 'sans-serif' },
    card: { backgroundColor: 'white', borderRadius: '20px', padding: '40px', width: '100%', maxWidth: '500px', textAlign: 'center', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' },
    button: (color) => ({
      backgroundColor: color, color: 'white', border: 'none', borderRadius: '8px', padding: '15px', margin: '8px 0', width: '100%', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '11px', cursor: 'pointer', transition: '0.3s'
    })
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.card}>
        <h1 style={{ color: '#007bff', fontSize: '28px', margin: '0 0 10px 0' }}>Centro de Descargas</h1>
        <p style={{ color: '#666', fontSize: '14px', marginBottom: '30px' }}>Haz clic en los botones para obtener tus archivos PDF.</p>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {buttons.map((btn, index) => (
            <button 
              key={index} 
              style={styles.button(btn.color)}
              onClick={() => handleDownload(btn.file)} // Ejecuta la descarga
            >
              {btn.text}
            </button>
          ))}
          
          <button 
            onClick={onBack} 
            style={{...styles.button('#212529'), marginTop: '20px', border: '1px solid #444', opacity: '0.8'}}
          >
            Regresar al Proyecto Principal
          </button>
        </div>
      </div>
    </div>
  );
};

export default DownloadCenter;