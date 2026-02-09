const dlg = document.getElementById('dlg');
const btn = document.getElementById("btnAbrir");
btn.addEventListener("click", (e)=>{
    dlg.showModal();
    //
    dlg.addEventListener("close", ()=>{
        if (dlg.returnValue=="ok") {
            location.href = "Form_BS5.html";
        }
    });
});