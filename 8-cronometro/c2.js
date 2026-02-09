const display = document.getElementById("cronometro");
const btnStart = document.getElementById("btnStart");
const btnStop = document.getElementById("btnStop");
const btnReset = document.getElementById("btnReset");

// Instancia limpia, sin parámetros
const crono = new Cronometro();

crono.addEventListener("tick", (e) => {
    display.textContent = e.detail.formato;
});

crono.addEventListener("stop", () => {
    display.style.color = "red";
});

crono.addEventListener("tick", () => {
    display.style.color = "white";
});

btnStart.addEventListener("click", () => crono.iniciar());
btnStop.addEventListener("click", () => crono.detener());
btnReset.addEventListener("click", () => crono.reiniciar());