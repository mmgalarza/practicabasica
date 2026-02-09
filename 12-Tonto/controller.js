const coche = document.getElementById('coche');
const btnPlay = document.getElementById('btnPlay');

btnPlay.addEventListener('click', () => {
    //
    coche.classList.remove('animar-coche');
    void coche.offsetWidth; 
    coche.classList.add('animar-coche');
    //
});