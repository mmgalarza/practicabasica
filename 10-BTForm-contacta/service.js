class ContactService {
    constructor() {
        this.payload = {
            nombre: "",
            email: "",
            mensaje: "",
            metadata: {}
        };
        this.status = "idle"; // idle | loading | success | error
        this.error = null;
    }

    // Abstraemos el llenado de datos
    fillPayload(formData, currentTheme) {
        this.payload = {
            nombre: formData.get('nombre'),
            email: formData.get('email'),
            mensaje: formData.get('mensaje'),
            metadata: {
                fecha: new Date().toLocaleString(),
                tema: currentTheme
            }
        };
    }

    // Getter para obtener el estado actual del objeto
    get data() {
        return {
            payload: this.payload,
            status: this.status,
            error: this.error
        };
    }

    // Método para simular guardado (ej. en una Base de Datos o LocalStorage)
    async save() {
        this.status = "loading";
        try {
            console.log("Guardando en base de datos...", this.payload);
            // Simulamos delay de red
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            localStorage.setItem('ultimo_contacto', JSON.stringify(this.payload));
            this.status = "success";
            return true;
        } catch (err) {
            this.status = "error";
            this.error = "Error al guardar localmente";
            return false;
        }
    }

    // Método para mandar por correo (abstracción del mailto o API externa)
    send() {
        const { nombre, email, mensaje } = this.payload;
        const subject = encodeURIComponent(`Nuevo mensaje de ${nombre}`);
        const body = encodeURIComponent(`De: ${nombre} (${email})\n\nMensaje: ${mensaje}`);
        
        // Ejecuta la acción de correo
        window.location.href = `mailto:admin@empresa.com?subject=${subject}&body=${body}`;
    }
}