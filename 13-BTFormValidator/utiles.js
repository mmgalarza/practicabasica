/**
 *
 * Utilidades, helpers, etc.
 *
 * Crea un objeto similar a FormData pero utilizando los IDs
 * de los elementos en lugar de los atributos name.
 */
const formDataByIds = (formElement) => {
    const data = new Map();
    const inputs = formElement.querySelectorAll("input[id], select[id], textarea[id]");

    inputs.forEach((input) => {
        let value = input.value;

        // Si el tipo es fecha, convertimos de yyyy-mm-dd a dd/mm/aaaa
        if (input.type === "date" && value) {
            const [year, month, day] = value.split("-");
            value = `${day}/${month}/${year}`;
        }

        // Podrías añadir más tipos aquí en el futuro (ej. checkbox, file...)

        data.set(input.id, value);
    });

    return {
        get: (id) => data.get(id)
    };
};
