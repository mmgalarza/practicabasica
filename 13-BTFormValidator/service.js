class CandidatoService {
    constructor() {
        this.payload = {
            dni: "",
            nombre: "",
            fechaNacimiento: "",
            email: "",
            web: "",
            password: "",
            metadata: {}
        };
        this.status = "idle";
        this.error = null;
    }

    _isDniValido(dni) {
        if (!dni) return false;

        // 1. Quitamos espacios y guiones ANTES de validar nada
        const limpio = dni.toString().replace(/[\s-]/g, "");

        // 2. Ahora comprobamos que el formato sea de 8 números + 1 letra
        const regexEstricta = /^\d{8}[A-Z]$/i;
        if (!regexEstricta.test(limpio)) return false;

        // 3. Cálculo de la letra sobre el string ya limpio
        const numero = parseInt(limpio.substring(0, 8), 10);
        const letraEnviada = limpio.substring(8).toUpperCase();
        const letras = "TRWAGMYFPDXBNJZSQVHLCKE";

        return letras.charAt(numero % 23) === letraEnviada;
    }

    _isMayorEdad(fechaStr) {
        if (!fechaStr) return false;
        // Divide dd/mm/aaaa
        const parts = fechaStr.split('/');
        if (parts.length !== 3) return false;
        
        const birthDate = new Date(parts[2], parts[1] - 1, parts[0]);
        const today = new Date();
        
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age >= 18;
    }

    validate(field, value) {
        switch(field) {
            case 'dni':
                return this._isDniValido(value);
            case 'birthdate':
                return this._isMayorEdad(value);
            default:
                return true;
        }
    }

    fillPayload(formData, currentTheme) {
        this.payload = {
            dni: formData.get('dni'),
            nombre: formData.get('nombre'),
            fechaNacimiento: formData.get('birthdate'),
            email: formData.get('email'),
            web: formData.get('web'),
            password: formData.get('password'),
            metadata: {
                fechaRegistro: new Date().toLocaleString(),
                temaVisual: currentTheme
            }
        };
    }

    get data() {
        return {
            payload: this.payload,
            status: this.status,
            error: this.error
        };
    }

    async save() {
        // Validación de integridad final
        if (!this._isDniValido(this.payload.dni)) {
            this.status = "error";
            this.error = "DNI Inválido: La letra no corresponde.";
            return false;
        }

        if (!this._isMayorEdad(this.payload.fechaNacimiento)) {
            this.status = "error";
            this.error = "Candidato menor de edad.";
            return false;
        }

        this.status = "loading";
        try {
            console.log("Guardando en dominio...", this.payload);
            await new Promise(resolve => setTimeout(resolve, 1000));
            localStorage.setItem('ultimo_candidato', JSON.stringify(this.payload));
            this.status = "success";
            return true;
        } catch (err) {
            this.status = "error";
            this.error = "Error crítico de persistencia.";
            return false;
        }
    }

    send() {
        const { nombre, dni, email, web, fechaNacimiento } = this.payload;
        const subject = encodeURIComponent(`Nuevo Candidato: ${nombre}`);
        const body = encodeURIComponent(
            `FICHA DE CANDIDATO\n` +
            `==================\n` +
            `Nombre: ${nombre}\n` +
            `DNI: ${dni}\n` +
            `F. Nacimiento: ${fechaNacimiento}\n` +
            `Email: ${email}\n` +
            `Web: ${web}\n`
        );
        window.location.href = `mailto:rrhh@empresa.com?subject=${subject}&body=${body}`;
    }
}