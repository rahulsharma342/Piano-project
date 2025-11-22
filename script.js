let stick=document.querySelectorAll(".stick, .black");
stick.forEach((el)=>{
    el.addEventListener("click",(el)=>{
        let no = el.target.getAttribute("data-value");
        let audio=new Audio(`./audio/${no}.mp3`);
        audio.play();
        el.target.classList.add("active");
        setTimeout(() => {
            el.target.classList.remove("active");
        }, 150);
    })
})

document.addEventListener("keydown",(e)=>{
    let key = e.key.toUpperCase();
    let pianoKey = document.querySelector(`[data-value="${key}"]`);

    if(pianoKey){
        let audio = new Audio(`./audio/${key}.mp3`);
        audio.play();

        pianoKey.classList.add("active");
        setTimeout(() => {
            pianoKey.classList.remove("active");
        }, 150);
    }
});