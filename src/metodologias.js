import React, { useState } from 'react';
import imgCascada from './cascada.png';
import imgV from './V.png';
import imgAgiles from './metodologias_agiles.png';
import imgScrum from './scrum.png';
import imgKanban from './kanban.png';
import imgXp from './xp.png';
import imgHibridas from './hibridas.png';

const Parcial2 = ({ onBack }) => {
  const [modalActivo, setModalActivo] = useState(null);
  const [hoveredButton, setHoveredButton] = useState(null);

  const metodologias = {
    cascada: {
      titulo: "Modelo en Cascada",
      subtitulo: "El enfoque clásico secuencial",
      imagen: imgCascada,
    },
    modeloV: {
      titulo: "Modelo V",
      subtitulo: "Validación y verificación paralela",
      imagen: imgV,
      descripcion: [
        "1. Requisitos",
        "2. Diseño del sistema",
        "3. Diseño detallado",
        "4. Pruebas unitarias",
        "5. Pruebas de integración"
      ]
    },
    agiles: {
      titulo: "Metodologías Ágiles",
      subtitulo: "Desarrollo iterativo e incremental",
      imagen: imgAgiles,
      descripcion: [
        "1. Iteraciones cortas",
        "2. Entregas frecuentes",
        "3. Retroalimentación constante",
        "4. Adaptabilidad al cambio",
        "5. Trabajo colaborativo"
      ]
    },
    scrum: {
      titulo: "Scrum",
      subtitulo: "Framework ágil basado en Sprints",
      imagen: imgScrum,
      descripcion: [
        "1. Product Backlog",
        "2. Sprint Planning",
        "3. Sprint",
        "4. Daily Scrum",
        "5. Sprint Review"
      ]
    },
    kanban: {
      titulo: "Kanban",
      subtitulo: "Gestión visual del trabajo",
      imagen: imgKanban,
      descripcion: [
        "1. Tablero visual",
        "2. Flujo continuo",
        "3. Límites WIP",
        "4. Mejora continua",
        "5. Entregas constantes"
      ]
    },
    xp: {
      titulo: "Extreme Programming (XP)",
      subtitulo: "Calidad y buenas prácticas",
      imagen: imgXp,
      descripcion: [
        "1. Programación en pareja",
        "2. Desarrollo guiado por pruebas",
        "3. Integración continua",
        "4. Refactorización",
        "5. Comunicación constante"
      ]
    },
    hibridas: {
      titulo: "Metodologías Híbridas",
      subtitulo: "Combinación de enfoques",
      imagen: imgHibridas,
      descripcion: [
        "1. Integración de modelos",
        "2. Adaptabilidad",
        "3. Estructura + flexibilidad",
        "4. Gestión personalizada",
        "5. Optimización de procesos"
      ]
    }
  };

  const estilos = {
    container: {
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      textAlign: 'center',
      backgroundColor: '#fff',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    },
    descripcion: {
      maxWidth: '850px',
      fontSize: '14px',
      lineHeight: '1.6',
      color: '#333',
      margin: '0 auto 20px'
    },
    divisor: {
      width: '100%',
      border: 'none',
      borderTop: '1px solid #ccc',
      margin: '20px 0'
    },
    filaCuatro: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '15px',
      maxWidth: '800px',
      width: '100%',
      marginBottom: '15px'
    },
    filaTres: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '15px',
      maxWidth: '800px',
      width: '100%',
      margin: '0 auto 20px'
    },
    botonColor: {
      padding: '12px',
      fontSize: '14px',
      fontWeight: 'bold',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      width: '100%',
      height: '48px'
    },
    botonLink: {
      display: 'block',
      width: '280px',
      padding: '10px',
      margin: '10px 0',
      backgroundColor: 'transparent',
      border: '1px solid #007bff',
      color: '#007bff',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '15px',
      transition: 'all 0.3s ease'
    },
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    },
    modalContenido: {
      backgroundColor: '#fff',
      width: '90%',
      maxWidth: '500px',
      borderRadius: '8px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
      overflow: 'hidden'
    },
    tarjetaBeige: {
      backgroundColor: '#FFF9E3',
      margin: '15px',
      padding: '25px',
      borderRadius: '5px',
      textAlign: 'left',
      color: '#5D4037',
      border: '1px solid #eee'
    }
  };

  return (
    <div style={estilos.container}>

      <h1>METODOLOGÍAS DE DESARROLLO DE SW</h1>

      <p style={estilos.descripcion}>
        Las metodologías de desarrollo de software son un conjunto de técnicas y métodos organizativos que se aplican para diseñar soluciones de software informático. El objetivo de las distintas metodologías es el de intentar organizar los equipos de trabajo para que estos desarrollen las funciones de un programa de la mejor manera posible.

      </p>

      <h2>TIPOS DE METODOLOGÍAS</h2>
      <hr style={estilos.divisor} />

      <div style={estilos.filaCuatro}>
        <button style={{ ...estilos.botonColor, backgroundColor: '#007bff' }} onClick={() => setModalActivo('cascada')}>CASCADA</button>
        <button style={{ ...estilos.botonColor, backgroundColor: '#6c757d' }} onClick={() => setModalActivo('modeloV')}>MODELO V</button>
        <button style={{ ...estilos.botonColor, backgroundColor: '#198754' }} onClick={() => setModalActivo('agiles')}>ÁGILES</button>
        <button style={{ ...estilos.botonColor, backgroundColor: '#dc3545' }} onClick={() => setModalActivo('scrum')}>SCRUM</button>
      </div>

      <div style={estilos.filaTres}>
        <button style={{ ...estilos.botonColor, backgroundColor: '#ffc107', color: '#000' }} onClick={() => setModalActivo('kanban')}>KANBAN</button>
        <button style={{ ...estilos.botonColor, backgroundColor: '#0dcaf0', color: '#000' }} onClick={() => setModalActivo('xp')}>XP</button>
        <button style={{ ...estilos.botonColor, backgroundColor: '#212529' }} onClick={() => setModalActivo('hibridas')}>HÍBRIDAS</button>
      </div>

      <hr style={estilos.divisor} />

      <h3>LINK A TABLERO DE TRABAJO</h3>

      <button
        style={estilos.botonLink}
        onClick={() =>
          window.open(
            "https://utd-team-analisisydiseno5bis.atlassian.net/jira/software/projects/KAN/boards/1?jql=assignee+%3D+empty",
            "_blank"
          )
        }
      >
        -- JIRA --
      </button>

      <hr style={estilos.divisor} />

      <button style={estilos.botonLink} onClick={onBack}>
        - REGRESAR MENÚ PRINCIPAL -
      </button>

      <div style={{ marginTop: '30px' }}> 
        <h2 style={{ fontSize: '24px' }}> When darkness rolls on you, push on through </h2> 
        <h1 style={{ fontSize: '32px' }}> Alumna: Soria Muñoz Bibiana Paola </h1> 
      </div>

     {/* --- MODAL MODIFICADO --- */}
     {modalActivo && (
        <div 
          style={{
            ...estilos.overlay,
            backgroundColor: 'rgba(0,0,0,0.85)', // Fondo un poco más oscuro para mejor contraste
          }} 
          onClick={() => setModalActivo(null)}
        >
          {/* onClick en el overlay cierra el modal al tocar fuera */}
          <div 
            style={{
              ...estilos.modalContenido,
              width: '95%', // Más ancho en pantallas pequeñas
              maxWidth: '650px', // No demasiado ancho en escritorio
              maxHeight: '90vh', // Máximo 90% de la altura de pantalla
              backgroundColor: '#fff',
              overflow: 'hidden', // Mantenemos hidden aquí para el cabezal
              display: 'flex',
              flexDirection: 'column'
            }} 
            onClick={(e) => e.stopPropagation()}
          >
            {/* e.stopPropagation evita que se cierre al tocar la imagen */}
            
            {/* CABEZAL DEL MODAL (con título) */}
            <div style={{ 
              padding: '12px 18px', 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              borderBottom: '1px solid #eee',
              backgroundColor: '#fafafa', // Un fondo sutil para el cabezal
              flexShrink: 0 // Evita que el cabezal se encoja
            }}>
              <span style={{fontWeight: 'bold', color: '#222', fontSize: '16px'}}>
                {metodologias[modalActivo].titulo}
              </span>
              <button 
                onClick={() => setModalActivo(null)} 
                style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '24px', color: '#999', padding: '0 5px' }}
              >
                ✕
              </button>
            </div>

            {/* CUERPO DEL MODAL: SOLO LA IMAGEN CON SCROLL */}
            <div style={{
              padding: '10px', // Un pequeño margen sutil
              backgroundColor: '#fff',
              overflowY: 'auto', // <--- ¡AQUÍ ESTÁ LA MAGIA! Agrega scroll vertical si la imagen es muy alta
              flexGrow: 1, // Toma todo el espacio disponible
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'start', // Centramos la imagen arriba si hay scroll
            }}>
              <img
                  src={metodologias[modalActivo].imagen}
                  alt={metodologias[modalActivo].titulo}
                  style={{
                    maxWidth: "100%", // No se sale del ancho del modal
                    height: "auto", // Mantiene proporción
                    display: 'block'
                  }}
                />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Parcial2;