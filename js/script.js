const projects = [
    { id: 1, icon: 'bi-filetype-html', folder: '1-html5_css3', description: 'HTML5 & CSS3', title: 'Fundamentos Web' },
    { id: 2, icon: 'bi-input-cursor-text', folder: '2-form_css3', description: 'Formularios CSS3', title: 'Formularios Avanzados' },
	{ id: 3, icon: 'bi-input-cursor-text', folder: '3-pug', description: 'Diseño Pug/Jade->HTML', title: 'Pug/Jade working' },
    { id: 4, icon: 'bi-puzzle', folder: '4-myframework', description: 'HTML5 Framework', title: 'Personalizacion nativa' },
    { id: 5, icon: 'bi-bootstrap', folder: '5-BS5-Apertura', description: 'Aperturas e integración', title: 'Framework visual Bootstrap 5' },
    { id: 6, icon: 'bi-images', folder: '6-OOP-SVG-Animado', description: 'OOP SVG Animado', title: 'Animación SVG con POO' },
    { id: 7, icon: 'bi-calculator', folder: '7-calculadora', description: 'Calculadora', title: 'Calculadora Web' },
    { id: 8, icon: 'bi-stopwatch', folder: '8-cronometro', description: 'Cronómetro', title: 'Cronómetro Digital' },
    { id: 9, icon: 'bi-menu-button', folder: '9-BTNavbar-pug', description: 'BT Navbar Pug', title: 'Barra de Navegación' },
    { id: 10, icon: 'bi-envelope', folder: '10-BTForm-contacta', description: 'BT Form Contacta', title: 'Formulario de Contacto' },
    { id: 11, icon: 'bi-keyboard', folder: '11-BTTeclado', description: 'Analisis POO', title: 'Teclado Virtual' },
    { id: 12, icon: 'bi-check-circle', folder: '13-BTFormValidator', description: 'BT Form Validator', title: 'Validador de Formularios' },
    { id: 13, icon: 'bi-cloud-sun', folder: '14-BTClima', description: 'Arquitectura desacoplada', title: 'Principios de Domain-Driven Design (DDD)' },
    { id: 14, icon: 'bi-clouds', folder: '15-BTEltiempo', description: 'BT El Tiempo', title: 'Pronóstico del Tiempo' }
];

const navContainer = document.querySelector('.sidebar-nav .nav');
const iframe = document.getElementById('viewer-iframe');
const lookme = document.getElementById('lookme');
const runme = document.getElementById('runme');
const downloadme = document.getElementById('downloadme');
const title = document.getElementById('title');
const description = document.getElementById('description');

function loadProject(proj) {
    // Actualizar iframe
    title.innerText = proj.title;
    description.innerText = proj.description;
    iframe.src = `${proj.folder}/readme.html`;
    lookme.src = `${proj.folder}/lookme.png`;
    runme.href = `${proj.folder}/index.html`;
    downloadme.href = `files/${proj.folder}.7z`;
    
    // Gestionar clases active
    document.querySelectorAll('.nav-link').forEach(btn => btn.classList.remove('active'));
    
    // Buscar y activar el botón correspondiente
    const projectButton = Array.from(document.querySelectorAll('.nav-link'))
        .find(btn => btn.textContent.includes(`${proj.id}.`));
    
    if (projectButton) {
        projectButton.classList.add('active');
    }
}

projects.forEach((proj, index) => {
	const button = document.createElement('button');
	button.className = `nav-link text-start ${index === 0 ? 'active' : ''}`;
	button.innerHTML = `<i class="bi ${proj.icon}"></i> ${proj.id}. ${proj.description}`;

	// Evento de clic
	button.onclick = () => loadProject(proj);

	navContainer.appendChild(button);
});

loadProject(projects[0]);
