class Calculadora {
  constructor(callback) {
    this.acc = 0;
    this.buffer = null;
    this.op = null;
    this.error = null;
    this.historyList = []; 
    this.cb = callback;
  }

  _notify() {
    if (this.cb) {
      this.cb({
        valor: this.buffer !== null ? this.buffer : this.acc,
        isError: this.error !== null,
        error: this.error,
        history: [...this.historyList] // Enviamos una copia para proteger el original
      });
    }
  }

  // Agrega una entrada al historial
  _addToHistory(valor, operando) {
    this.historyList.push({
      val: valor,
      op: operando || ''
    });
  }

  input(num) {
    if (this.error) return;
    try {
      const v = parseFloat(num);
      if (isNaN(v)) throw new Error("E_FORMATO");
      this.buffer = v;
      this._notify();
    } catch (e) {
      this._setError(e.message);
    }
  }

  setOperation(operador) {
    if (this.error) return;
    try {
      if (this.buffer !== null) {
        // Al definir operación, guardamos en el historial lo que acabamos de escribir
        this._addToHistory(this.buffer, operador);
        
        if (this.op) {
          this._compute();
        } else {
          this.acc = this.buffer;
        }
        this.op = operador;
        this.buffer = null;
      } else if (this.op) {
        // Si solo cambiamos de operador (ej: pulsé + y luego -)
        this.op = operador;
        // Actualizamos el último operador del historial
        if (this.historyList.length > 0) {
          this.historyList[this.historyList.length - 1].op = operador;
        }
      }
      this._notify();
    } catch (e) {
      this._setError(e.message);
    }
  }

  execute() {
    if (this.error || !this.op || this.buffer === null) return;
    try {
      // Guardamos el último número antes del igual
      this._addToHistory(this.buffer, '=');
      this._compute();
      this._addToHistory(this.acc, '=');
      this.op = null;
      this._notify();
    } catch (e) {
      this._setError(e.message);
    }
  }

  _compute() {
    const b = this.buffer;
    switch (this.op) {
      case '+': this.acc += b; break;
      case '-': this.acc -= b; break;
      case '*': this.acc *= b; break;
      case '/': 
        if (b === 0) throw new Error("E_DIV_ZERO");
        this.acc /= b; 
        break;
      default: throw new Error("E_OP_INVALIDA");
    }
    this.buffer = null;
  }

  _setError(msg) {
    this.error = msg;
    this._notify();
  }

  clear() {
    this.acc = 0;
    this.buffer = null;
    this.op = null;
    this.error = null;
    this.historyList = []; 
    this._notify();
  }
}