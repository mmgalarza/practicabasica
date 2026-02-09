const dis = document.getElementById('display');

const miReloj = new Reloj(220, (r) => {
    dis.textContent = r.formato;
});

// Inyectar en el DOM
const res= document.getElementById('respuesta');
res.appendChild(miReloj.elemento);

// Controles de botones
const btnInicio=document.getElementById('btnIniciar');

btnInicio.addEventListener('click', () => {
    miReloj.iniciar();
});

const btnDetener = document.getElementById('btnDetener');

btnDetener.addEventListener('click', () => {
    miReloj.detener();
});

// Iniciar automáticamente
miReloj.iniciar();
