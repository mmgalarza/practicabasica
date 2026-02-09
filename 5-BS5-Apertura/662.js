let elementos = [];

const btnAbrir = document.getElementById("btnOpen");
btnAbrir.addEventListener("click", (e)=>{
    const dlg=document.getElementById("dialog");
    dlg.classList.toggle("d-none");
});

//
// Usamos un formulario para añadir un elemento.
//
const frm = document.getElementById("formu");
frm.addEventListener("submit", (e)=>{
    //
    e.preventDefault();
    //
    const res= document.getElementById("resultado");
    const txtElemento = document.getElementById("elemento");
    //
    try {
        //
        // capturamos el valor de la clase HTMLInputText
        //
        const sElemento = txtElemento.value;
        //
        // añadimos el elemento al array
        //        
        elementos.push(sElemento);
        //
        // mapeamos el array creando una respuesta nueva.
        //
        const sHTMLOpciones = elementos.map((e) => {
            return `<li>${e}</li>`;
        }).join('');
        //
        res.innerHTML = `<ul>` + sHTMLOpciones + `</ul>`;
        //
        txtElemento.value='';
        //
        // actualizamos el total
        //
        const total= document.getElementById("total");
        total.innerHTML = `(${elementos.length}) Elementos totales.`;
        
    } catch (error) {
        res.innerHTML = `Se ha producido un fallo. ${error}`;
    }
});

// 
// Reset
//
const btnReset = document.getElementById("btnReset");
btnReset.addEventListener("click", (e)=>{
    //
    e.preventDefault();
    //
    const res= document.getElementById("resultado");
    const total= document.getElementById("total");    
    const txtElemento = document.getElementById("elemento");
    //
    try {
        elementos=[];
        res.innerHTML=`Lista esta vacía.`;
        total.innerHTML = `(0) Elementos totales.`;
        txtElemento.value='';        
    } catch (error) {
        res.innerHTML = `Se ha producido un fallo. ${error}`;
    }
});