class TecladoService {
    constructor(callback) {
        this.cb = callback;
        // Propiedades de estado para los modificadores
        this.ctrl = false;
        this.alt = false;
        this.shift = false;
    }

    input(keyState) {
        try {
            const { char, shift, ctrl, alt } = keyState;
            const keyUpper = char.toUpperCase();

            // 1. Sincronizar con teclado físico (si vienen activos en el evento)
            // Esto permite que el teclado físico mande sobre el estado virtual
            if (ctrl) this.ctrl = true;
            if (alt) this.alt = true;
            if (shift) this.shift = true;

            // 2. Gestionar si la tecla es puramente un modificador
            if (this._isModifierOnly(keyUpper)) {
                this._toggleModifier(keyUpper);
                return;
            }

            // 3. Procesar lógica principal
            this._processLogic(char, keyUpper);
            
            // 4. Limpiar estado tras procesar una tecla (para comportamiento Sticky)
            this.resetModifiers();
            
        } catch (e) {
            this._notify('ERROR', e.message);
        }
    }

    _toggleModifier(key) {
        if (key === 'CONTROL') this.ctrl = !this.ctrl;
        if (key === 'ALT')     this.alt = !this.alt;
        if (key === 'SHIFT')   this.shift = !this.shift;
    }

    resetModifiers() {
        this.ctrl = false;
        this.alt = false;
        this.shift = false;
    }

    _processLogic(char, keyUpper) {
        // Usamos las propiedades de la clase (this.ctrl, etc.) en lugar de variables locales
        
        // --- COMBINACIONES (Prioridad Máxima) ---
        if (this.ctrl || this.alt || this.shift) {
            let prefix = "";
            if (this.ctrl)  prefix += "CTRL_";
            if (this.alt)   prefix += "ALT_";
            if (this.shift) prefix += "SHIFT_";

            this._notify('COMMAND', `${prefix}${keyUpper}`);
            return;
        }

        // --- TECLAS DE ACCIÓN ---
        if (this._isActionKey(keyUpper)) {
            const accion = this._mapAction(keyUpper);
            // El Shift en acciones se trata como modificador de la acción
            this._notify('ACTION', this.shift ? `SHIFT_${accion}` : accion);
            return;
        }

        // --- CARÁCTER NORMAL ---
        if (char.length === 1) {
            const finalChar = this.shift ? char.toUpperCase() : char.toLowerCase();
            this._notify('INPUT_CHAR', finalChar);
        }
    }

    _isModifierOnly(key) {
        return ['CONTROL', 'SHIFT', 'ALT', 'ALTGR', 'META', 'CAPSLOCK'].includes(key);
    }

    _isActionKey(key) {
        return ['ENTER', 'BACKSPACE', 'ESCAPE', 'DELETE', 'TAB'].includes(key);
    }

    _mapAction(key) {
        const map = {
            'BACKSPACE': 'DELETE',
            'ESCAPE':    'CLEAR_ALL',
            'ENTER':     'SUBMIT'
        };
        return map[key] || key;
    }

    _notify(type, valor) {
        if (this.cb) this.cb({ type, valor });
    }
}