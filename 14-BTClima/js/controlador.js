/**
 * controlador.js - Capa de Aplicación
 * Orquestador que conecta el Dominio (ClimaService) con la Infraestructura (render).
 */

// 1. Inicialización de la Fuente de Verdad
const clima = new ClimaService();

// 2. Subcripciones a eventos
clima.addEventListener("cambio", (e) => {
    const { estado, factores, anterior } = e.detail;

    render('actualizar', { estado, factores, anterior });
    render('activeBtn', estado);
});

// 3. Botones UI
const btns = document.querySelectorAll(".btn-clima");

btns.forEach((btn)=>{
    btn.addEventListener("click",(e)=>{
        const estado = e.currentTarget.dataset.estado;
        clima.setEstado(estado);
    });
});

// 4. Inicialmente despejado
clima.setEstado('despejado');
