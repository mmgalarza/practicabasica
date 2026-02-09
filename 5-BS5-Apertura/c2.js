// metodo de validacion: Bootstrap5 (NO NATIVO DE HTML5)
// activo la capita de validacion jajaja

/*
*1: aplico la clase de validacion de bootstrap.
*2: detengo el comportamiento predeterminado del form.
*3: detengo la propagación de eventos.
*4: validacion Ok, acciones deseadas.
*/

const frm = document.getElementById("formu");
frm.addEventListener("submit", (e)=>{
    const f=e.target;
    //
    f.classList.add("was-validated"); // *1
    //
    if (!f.checkValidity()) {
        e.preventDefault(); // *2
        e.stopPropagation(); // *3
    } else {
        e.preventDefault(); // *4
        // 
        console.log("Formulario registrado con exito.");
        //
    }    
});
