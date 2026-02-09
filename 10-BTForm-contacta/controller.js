// Instanciamos el servicio
const contactService = new ContactService();

function setTheme(theme) {
    const card = document.getElementById('mainCard');
    card.classList.remove('theme-purple', 'theme-green', 'theme-black');
    if(theme) card.classList.add('theme-' + theme);
    card.dataset.theme = theme || 'default';
}

// Referencia a los elementos de temas
const etemas = document.querySelectorAll(".color-dot");

// Subscribimos acciones a los botones de temas
etemas.forEach((ele)=>{
    ele.addEventListener("click",(e)=>{
        const {theme, color} = e.target.dataset;
        
        // Ejecutamos el cambio visual
        setTheme(theme);
        
        // Opcional
        console.log(`Cambiando a tema: ${theme || 'Por defecto'} con color: ${color}`);                
    });
});


//
// referencia al formulario
//
const frm = document.getElementById("formu");

frm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;

    if (!f.checkValidity()) {
        e.stopPropagation();
        f.classList.add('was-validated');
        return;
    }

    // 1. Recolectamos datos
    const formData = new FormData(f);
    const theme = document.getElementById('mainCard').dataset.theme;

    // 2. Usamos el servicio
    contactService.fillPayload(formData, theme);
    
    // 3. Ejecutamos persistencia
    const isSaved = await contactService.save();

    if (isSaved) {
        console.log("¡Datos guardados con éxito! Procediendo a enviar correo...");
        contactService.send(); // Dispara el cliente de correo
    } else {
        console.error(contactService.data.error);
    }
});