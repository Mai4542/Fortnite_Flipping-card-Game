"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let easyId = document.getElementById("easy");
let mediumId = document.getElementById("medium");
let hardId = document.getElementById("hard");
let clickSound = new Audio("../assets/sounds/click.mp3");
easyId.addEventListener("click", () => {
    clickSound.currentTime = 0;
    clickSound.play();
    setTimeout(() => {
        localStorage.setItem("level", "easy");
        window.location.href = "../game/game.html";
    }, 200);
});
mediumId.addEventListener("click", () => {
    clickSound.currentTime = 0;
    clickSound.play();
    setTimeout(() => {
        localStorage.setItem("level", "medium");
        window.location.href = "../game/game.html";
    }, 200);
});
hardId.addEventListener("click", () => {
    clickSound.currentTime = 0;
    clickSound.play();
    setTimeout(() => {
        localStorage.setItem("level", "hard");
        window.location.href = "../game/game.html";
    }, 200);
});
//# sourceMappingURL=chooseLevel.js.map