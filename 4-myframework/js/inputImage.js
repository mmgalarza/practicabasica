const upImageBox = document.getElementById("upImageBox");
const inputImageFile = document.getElementById("inputImageFile");
const imagePreviewGrid = document.getElementById("imagePreviewGrid");

let filesArray = []; // almacena todas las imágenes

// Renderiza miniaturas
function imagesRenderPreview() {
    imagePreviewGrid.innerHTML = "";

    filesArray.forEach((file, index) => {
        const url = URL.createObjectURL(file);

        const item = document.createElement("div");
        item.classList.add("image-preview-item");

        item.innerHTML = `
            <img src="${url}" class="image-preview-img">
            <button class="image-delete-btn" data-index="${index}">&times;</button>
        `;

        imagePreviewGrid.appendChild(item);
    });

    // eliminar imagen
    document.querySelectorAll(".image-delete-btn").forEach((btn) => {
        btn.onclick = (e) => {
            e.stopPropagation();
            const i = e.target.dataset.index;
            filesArray.splice(i, 1);
            imagesRenderPreview();
        };
    });
}

// Selección por clic
upImageBox.addEventListener("click", () => inputImageFile.click());

inputImageFile.addEventListener("change", () => {
    filesArray = [...filesArray, ...inputImageFile.files];
    imagesRenderPreview();
});

// DRAG & DROP
upImageBox.addEventListener("dragover", (e) => {
    e.preventDefault();
    upImageBox.classList.add("dragover");
});

upImageBox.addEventListener("dragleave", () => {
    upImageBox.classList.remove("dragover");
});

upImageBox.addEventListener("drop", (e) => {
    e.preventDefault();
    upImageBox.classList.remove("dragover");

    const dropped = [...e.dataTransfer.files].filter((f) => f.type.startsWith("image/"));
    filesArray = [...filesArray, ...dropped];

    imageRenderPreview();
});