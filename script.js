// Datos de proyectos actualizados
const proyectos = [
    {
        titulo: "Plataforma Web de Gestión Turística y Reservas",
        tech: "CMS / PHP / JavaScript / MySQL",
        desc: "Sistema web integral para agencia de turismo compuesto por un panel administrativo (CMS) para el control de tours/reservas y un portal público optimizado para la visualización de catálogo y precios.",
        imagen: "assets/proyecto1.png"
    },
    {
        titulo: "Aplicación Móvil de Visualización de Proyectos Regionales",
        tech: "Android / Kotlin / Mapbox / REST API",
        desc: "Aplicación móvil Android con mapa interactivo para la geolocalización, difusión y seguimiento de proyectos de desarrollo social en el sur del Perú.",
        imagen: "assets/proyecto2.png"
    },
    {
        titulo: "Portal Web de Gestión de Campeonatos Deportivos",
        tech: "JavaScript / Node.js / WebSockets / SQL",
        desc: "Sistema web para la programación de partidos, administración de fixtures, registro de equipos y control en tiempo real de tablas de posiciones y estadísticas.",
        imagen: "assets/proyecto3.png"
    }
];

// Función para renderizar proyectos en el DOM
function renderizarProyectos() {
    const contenedor = document.querySelector('.grid-proyectos');
    contenedor.innerHTML = '';

    proyectos.forEach(proyecto => {
        const card = document.createElement('article');
        card.className = 'card-proyecto';
        card.innerHTML = `
            <img src="${proyecto.imagen}" alt="Captura de ${proyecto.titulo}" class="img-proyecto">
            <div class="info-proyecto">
                <h3>${proyecto.titulo}</h3>
                <span class="tech">${proyecto.tech}</span>
                <p>${proyecto.desc}</p>
            </div>
        `;
        contenedor.appendChild(card);
    });
}

// Evento: scroll suave al hacer clic en navegación
document.querySelectorAll('nav a').forEach(enlace => {
    enlace.addEventListener('click', (e) => {
        e.preventDefault();
        const destino = document.querySelector(enlace.getAttribute('href'));
        destino.scrollIntoView({ behavior: 'smooth' });
    });
});

// Inicialización
document.addEventListener('DOMContentLoaded', renderizarProyectos);