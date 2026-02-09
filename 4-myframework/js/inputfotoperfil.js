/* INPUT FOTO PERFIL */
const inputFotoPerfil = document.getElementById("inputFotoPerfil");
const fotoPerfilPreview = document.getElementById("fotoPerfilPreview");

inputFotoPerfil.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        fotoPerfilPreview.innerHTML = `<img src="${event.target.result}" alt="Perfil">`;
    };
    reader.readAsDataURL(file);
});