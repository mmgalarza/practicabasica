
const pass2 = document.getElementById('pass2');
pass2.oninput = (e) => {
    e.preventDefault();
    const pass = document.getElementById('pass');
    if (pass.value !== pass2.value) {
        pass2.setCustomValidity("Las contraseñas no coinciden");
    } else {
        pass2.setCustomValidity("");
    }
    pass2.reportValidity();
};

/* capturo el form */
const frmReg = document.getElementById('frmReg');

/* capturo el evento submit */
frmReg.onsubmit = async (e) => {
    e.preventDefault();
    
    //1. compruebo su validez
    if (!frmReg.checkValidity()) {
        frmReg.reportValidity();
        return;
    }
    
    //2. reunion de datos
    const datos = new FormData(frmReg);
    
    //3. preparamos como json
    const json = Object.fromEntries(datos.entries());
    
    //4. solicitamos controladamente
    try {
        // 5. envio datos de la solicitud
        const respuesta = await fetch('/api/register', {
                            method: 'POST',
                            headers: {
                                'Content-type': 'application/json'
                            },
                            body: JSON.stringify(json)
        });
        
        //6. luego convertimos la respuesta en JSON
        const resultado = await respuesta.json();
        
        // 7. reaccionamos en la interface
        alerta(JSON.stringify(resultado));
        
    } catch (err) {
        // 8. mientras que si falla
        alerta('Se ha producido un fallo en la solicitud');
    }
};

/* personalizo el evento reset */

const btnReset = document.getElementById('btnReset');
btnReset.onclick = (e) => {
    /* agrego al reset original una serie de comportamientos */
    const foto = document.getElementById('fotoPerfilPreview');
    foto.innerHTML = `
                    <svg srcxmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                      <path
                        d="M12 12c2.7 0 4.9-2.2 4.9-4.9S14.7 2.2 12 2.2 7.1 4.4 7.1 7.1 9.3 12 12 12zm0 2.2c-3.3 0-9.8 1.7-9.8 5v2.7h19.6v-2.7c0-3.3-6.5-5-9.8-5z" />
                    </svg>    
                    `;
};

/* personalizo el evento de cancelar */
const btnCancelar = document.getElementById('btnCancel');
btnCancelar.onclick = async (e) => {
    const seguro = await confirma('¿Seguro que quieres cancelar?');
    if (seguro) {
        console.log('gogleee...');
    }
};

/* personalizo la funcion de alerta */
/* utilizo la clase dlg que de propia interface */

const alerta = (msg) => {
    const htmlDialog = `
         <dialog id="_dlg" class="dlg dlg-alert">
            <h2 class="dlg-title">Atención</h2>
            <p class="dlg-body">${msg}</p>
            <div class="dlg-actions">
                <button id="_btn" class="dlg-close btn btn-secondary">Cerrar</button>
            </div>
        </dialog>
    `;
    let _dlg = document.getElementById('_dlg');
    if (!_dlg) {
        document.body.insertAdjacentHTML('beforeend', htmlDialog);
        _dlg = document.getElementById('_dlg');
        const _btn = document.getElementById('_btn');
        _btn.onclick = () => {
            _dlg.close();
        };
    }
    _dlg.showModal();
};

const confirma = (msg) => {
    return new Promise((resuelve) => {
        const htmlDialog = `
            <dialog id="_dlg" class="dlg dlg-alert fx-pulse">
                <h2 class="dlg-title">Atención</h2>
                <p class="dlg-body">${msg}</p>
                <div class="dlg-actions">
                    <button id="_btnOk" class="btn btn-primary">Aceptar</button>
                    <button id="_btnCancel" class="btn btn-secondary">Cancelar</button>
                </div>
            </dialog>
        `;

        let _dlg = document.getElementById('_dlg');
        if (!_dlg) {
            document.body.insertAdjacentHTML('beforeend', htmlDialog);
            _dlg = document.getElementById('_dlg');
        }

        const btnOk = document.getElementById('_btnOk');
        const btnCancel = document.getElementById('_btnCancel');

        // Resolvemos la promesa según el botón
        btnOk.onclick = () => {
            _dlg.close();
            resuelve(true);
        };
        btnCancel.onclick = () => {
            _dlg.close();
            resuelve(false);
        };

        _dlg.showModal();
    });
};


