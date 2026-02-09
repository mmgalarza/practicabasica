/* Script carrusel */

const slides = document.querySelector(".carousel-slides");
const totalSlides = document.querySelectorAll(".carousel-slide").length;
const nextSlider = document.getElementById("next"); //captura next
const prevSlider = document.getElementById("prev"); //captura prev
let index = 0;

//subscribe el evento click para el boton next
nextSlider.addEventListener("click", 
    () => {
        index = (index + 1) % totalSlides;
        slides.style.transform = `translateX(-${index * 100}%)`;
        }
);

//subscribe el evento click para el boton prev
prevSlider.addEventListener("click", 
    () => {
            index = (index - 1 + totalSlides) % totalSlides;
            slides.style.transform = `translateX(-${index * 100}%)`;
    }
);