// Instanciamos el nuevo servicio
const candidatoService = new CandidatoService();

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
// Referencia al formulario
//
const frm = document.getElementById("formu");

//
// Validacion Extra de Validación
//
const checkValidityExtra = (form) => {
    const formData = formDataByIds(form); 
    const validar = (sel, type, val, msjError) => {
        const input = form.querySelector(sel);
        if (val && !candidatoService.validate(type, val)) {
            input.setCustomValidity(msjError);
            const feedback = input.parentElement.querySelector('.invalid-feedback');
            if (feedback) feedback.textContent = msjError;
        } else {
            input.setCustomValidity("");
        }
    };    
    
    // 1. Validar DNI (usamos el value directo para que el servicio limpie guiones)
    validar('#dni', 'dni', form.querySelector('#dni').value, "La letra del DNI no es válida");

    // 2. Validar Edad (usamos el valor del helper porque ya viene en dd/mm/aaaa)
    validar('#birthdate', 'birthdate', formData.get('birthdate'), "Debes ser mayor de 18 años");
    
    return form.checkValidity();
};

//
// Submit
//
frm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;

    // Validación nativa de Bootstrap 5
    if (!checkValidityExtra(f)) {
        e.stopPropagation();
        f.classList.add('was-validated');
        return;
    }

    // 1. Recolectamos datos, creando un formData pariendo de la id.
    const formData = formDataByIds(f);
    const theme = document.getElementById('mainCard').dataset.theme;

    // 2. Usamos el servicio adaptado
    candidatoService.fillPayload(formData, theme);
    
    // 3. Ejecutamos persistencia asíncrona
    const isSaved = await candidatoService.save();

    if (isSaved) {
        console.log("¡Candidato registrado con éxito! Procediendo a enviar correo...");
        candidatoService.send(); // Dispara el cliente de correo
    } else {
        // Accedemos al error a través del getter 'data' del servicio
        console.error(candidatoService.data.error);
        alert("Hubo un error al procesar el registro.");
    }
});