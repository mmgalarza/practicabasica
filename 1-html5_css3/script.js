//
// capturo el elemento anchor logoMini
const btLogo = document.getElementById('logoMini');
btLogo.addEventListener("click", (e)=> {
    //
    // Detengo el comportamient habitual de un anchor
    e.preventDefault();
    //
    // capturo el elemento HTML subMenuHeader
    const submenu = document.querySelector('.subMenuHeader');
    submenu.classList.toggle('visible');
});

//
// capturo el elemento anchor linkHome
const lnkHome = document.getElementById('linkHome');
lnkHome.addEventListener("click", (e)=>{
    //
    // Detengo el comportamient habitual de un anchor
    e.preventDefault();
    //
    // capturo el elemento HTML subMenuHeader
    const submenu = document.querySelector('.subMenuHeader');
    submenu.classList.toggle('visible');
    //
    // scroleo al inicio
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });    
});