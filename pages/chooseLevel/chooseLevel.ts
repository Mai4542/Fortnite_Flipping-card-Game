let easyId = document.getElementById("easy") as HTMLButtonElement;
let mediumId = document.getElementById("medium") as HTMLButtonElement;
let hardId = document.getElementById("hard") as HTMLButtonElement;
let clickSound = new Audio("/assets/sounds/click.mp3") as HTMLAudioElement;

easyId.addEventListener("click", () => {
        clickSound.currentTime = 0;
    clickSound.play();
    setTimeout(() => {
        localStorage.setItem("level", "easy");
         window.location.replace("../game/game.html");
    }, 200);

});

mediumId.addEventListener("click", () => {
    clickSound.currentTime = 0;
    clickSound.play();
    setTimeout(() => {        
        localStorage.setItem("level", "medium");
         window.location.replace("../game/game.html");
    }, 200);
});

hardId.addEventListener("click", () => {
    clickSound.currentTime = 0;
    clickSound.play();
    setTimeout(() => {        
        localStorage.setItem("level", "hard");
         window.location.replace("../game/game.html");
    }, 200);
});