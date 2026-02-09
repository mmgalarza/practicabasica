const upDocsBox = document.getElementById("upDocsBox");
const inputDocsFile = document.getElementById("inputDocsFile");
const docsPreviewGrid = document.getElementById("docsPreviewGrid");

let docsArray = []; // almacena todos los documentos

// Renderiza la vista previa
function docsRenderPreview() {
    docsPreviewGrid.innerHTML = "";

    docsArray.forEach((file, index) => {
        const item = document.createElement("div");
        item.classList.add("docs-preview-item");

        item.innerHTML = `
            <div class="docs-preview-icon"></div>
            <div class="docs-preview-name">${file.name}</div>
            <button class="docs-delete-btn" data-index="${index}">&times;</button>
        `;

        docsPreviewGrid.appendChild(item);
    });

    document.querySelectorAll(".docs-delete-btn").forEach((btn) => {
        btn.onclick = (e) => {
            e.stopPropagation();

            const i = e.target.dataset.index;
            docsArray.splice(i, 1);
            docsRenderPreview();
        };
    });
}

// Selección por clic
upDocsBox.addEventListener("click", () => inputDocsFile.click());

inputDocsFile.addEventListener("change", () => {
    docsArray = [...docsArray, ...inputDocsFile.files];
    docsRenderPreview();
});

// Drag & drop
upDocsBox.addEventListener("dragover", (e) => {
    e.preventDefault();
    upDocsBox.classList.add("dragover");
});

upDocsBox.addEventListener("dragleave", () => {
    upDocsBox.classList.remove("dragover");
});

upDocsBox.addEventListener("drop", (e) => {
    e.preventDefault();
    upDocsBox.classList.remove("dragover");

    const dropped = [...e.dataTransfer.files];
    docsArray = [...docsArray, ...dropped];

    docsRenderPreview();
});
