// capturo el menu por su id
const menu = document.getElementById("miMenu");

//capturo las opciones del menu
const opciones = menu.querySelectorAll(".dropdown-item");

//subscribo un controlador de evento para cada una de las opciones
opciones.forEach((opcion) => {
    opcion.addEventListener("click", (e) => {
        const op = +e.target.dataset.opcion;
        controladorOpciones(op);
    });
});

//controlador de opciones
const controladorOpciones = (item) => {
    const res = document.getElementById("respuesta");
    res.innerHTML=`Seleccionaste la opcion: ${item}`;
};
