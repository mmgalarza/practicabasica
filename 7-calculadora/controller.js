let input = ""; //global UI
// 
const views = {
    display: (valor) => {
        const el = document.getElementById("display");
        if (el) {
            el.innerHTML = valor;
            el.classList.remove('text-danger');
        }
    },
    history: (items) => {
        const el = document.getElementById("history-log");
        if (el && items) {
            el.innerHTML = items.map(item => `
                <div class="history-item ${item.op === '=' ? 'history-total' : ''}">
                    <span class="val">${item.val}</span>
                    <span class="op">${item.op}</span>
                </div>
            `).join("");
            el.scrollTop = el.scrollHeight;
        }
    },
    error: (msg) => {
        const el = document.getElementById("display");
        if (el) {
            el.innerHTML = msg;
            el.classList.add('text-danger');
        }
    }
};

const render = (type, data) => views[type]?.(data);

// Instancia con callback limpio
const calc = new Calculadora((status) => {
    if (status.isError) {
        render('error', status.error);
    } else {
        render('display', status.valor);
        render('history', status.history);
    }
});

// Manejador de eventos actualizado
const botones = document.querySelectorAll(".btn-calc");

botones.forEach((btn) => {
    btn.addEventListener("click", () => {
        const { num, op, action } = btn.dataset;

        if (num !== undefined) {
            if (num === "." && input.includes(".")) return;
            input += num;
            // IMPORTANTE: Aquí también usamos el renderizador
            render('display', input);
        }

        if (op) {
            if (input !== "") calc.input(input);
            calc.setOperation(op);
            input = "";
        }

        if (action === "equal") {
            if (input !== "") calc.input(input);
            calc.execute();
            input = "";
        }

        if (action === "clear") {
            input = "";
            calc.clear();
        }
    });
});
