/* INPUT AVATAR */
const grid = document.getElementById("inputAvatarGrid");
const avatarSelected = document.getElementById("inputAvatarSelected");
const folder = avatarSelected.dataset.folder;
const count = avatarSelected.max;
const selected = avatarSelected.value;

for (let i = 1; i <= count; i++) {
    const img = document.createElement("img");
    img.src = `${folder}/avatar${i}.svg`;
    img.setAttribute("data-index", i);
    if (i == selected) {
        img.classList.add("selected");
    }
    // accesibilidad
    img.setAttribute("role", "option");
    img.setAttribute("aria-label", `Avatar ${i}`);    
    // evento
    img.addEventListener("click", (e) => {
        grid.querySelectorAll("img").forEach((el) => el.classList.remove("selected"));
        img.classList.add("selected");
        avatarSelected.value = e.target.dataset.index;
    });

    grid.appendChild(img);
}
