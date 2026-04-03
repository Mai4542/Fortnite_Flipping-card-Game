import { Cards } from "../../data/data.js";
interface Card {
    id: string | number;
    img: string;
    name?: string;
}

let container = document.getElementById("gameContainer") as HTMLDivElement;
let level = localStorage.getItem("level") as string;

let flipSound = new Audio("/assets/sounds/flip.mp3") as HTMLAudioElement;
let goodSound = new Audio("/assets/sounds/good.mp3") as HTMLAudioElement;
let badSound = new Audio("/assets/sounds/bad.mp3") as HTMLAudioElement;
let winSound = new Audio("/assets/sounds/win.mp3") as HTMLAudioElement;

interface DuplicatedCard extends Card {
    uid: string;
}

const duplicatedCards: DuplicatedCard[] = Cards.flatMap((card: Card) => [
    { ...card, uid: `${card.id}_a` },
    { ...card, uid: `${card.id}_b` },
]);

let selectedCards: DuplicatedCard[] = [];
if (level === "easy") {
    selectedCards = duplicatedCards.slice(0, 6);
} else if (level === "medium") {
    selectedCards = duplicatedCards.slice(0, 12);
} else if (level === "hard") {
    selectedCards = duplicatedCards.slice(0, 16);
} else {
    selectedCards = duplicatedCards.slice(0, 6);
}

function shuffle<T>(array: T[]): T[] {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

const shuffledCards: DuplicatedCard[] = shuffle(selectedCards);
let flippedCards: HTMLDivElement[] = [];
let lockBoard: boolean = false;


function shakeCard(card: HTMLDivElement): void {
    card.style.animation = "shake 0.3s ease-in-out 0s 2";
    setTimeout(() => {
        card.style.animation = "";
    }, 600);
}

function checkMatch(): void {
    const [firstCard, secondCard] = flippedCards;

    if (firstCard!.dataset.id === secondCard!.dataset.id) {
        goodSound.play();
      
        firstCard!.classList.add("matched");
        secondCard!.classList.add("matched");

        flippedCards = [];
        lockBoard = false;
        checkWin();
    } else {
        badSound.play();
        
        
        shakeCard(firstCard!);
        shakeCard(secondCard!);
        
        setTimeout(() => {
            firstCard!.style.transform = "rotateY(180deg)";
            secondCard!.style.transform = "rotateY(180deg)";
            flippedCards = [];
            lockBoard = false;
        }, 600);
    }
}

function checkWin(): void {
    const matchedCards = document.querySelectorAll(".card.matched") as NodeListOf<HTMLDivElement>;
    
    if (matchedCards.length === shuffledCards.length) {
        winSound.play();
        setTimeout(() => {
            alert("🎉 You won! 🎉");
        }, 100);
        setTimeout(() => {
            window.location.href = "../chooseLevel/chooseLevel.html";
        }, 2000);
    }
}

shuffledCards.forEach((card: DuplicatedCard) => {
    const cardElement = document.createElement("div") as HTMLDivElement;
    
    cardElement.classList.add(
        "card", "relative", "cursor-pointer", "rounded-lg", "shadow-lg"
    );
    

    cardElement.style.width = "180px";
    cardElement.style.height = "190px";
    cardElement.style.transformStyle = "preserve-3d";
    cardElement.style.transition = "transform 0.4s ease-in-out";
    cardElement.dataset.id = String(card.id);
    cardElement.style.transform = "rotateY(180deg)";
   
    const front = document.createElement("div") as HTMLDivElement;
    front.className = "absolute w-full h-full rounded-lg";
    front.style.backgroundImage = `url(${card.img})`;
    front.style.backgroundSize = "cover";
    front.style.backgroundPosition = "center";
    front.style.backfaceVisibility = "hidden";
    front.style.transform = "rotateY(0deg)";
    front.style.borderRadius = "0.5rem";
  
    front.style.border = "2px solid rgba(255,255,255,0.3)";
    front.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";

    const back = document.createElement("div") as HTMLDivElement;
    back.className = "absolute w-full h-full rounded-lg";
    back.style.backfaceVisibility = "hidden";
    back.style.transform = "rotateY(180deg)";
    back.style.backgroundImage = "url('/assets/images/logoF.png')";
    back.style.backgroundSize = "cover";
    back.style.backgroundPosition = "center";
    back.style.borderRadius = "0.5rem";
    back.style.backgroundColor = "#6B7280";
    back.style.border = "2px solid rgba(255,255,255,0.2)";

    cardElement.appendChild(front);
    cardElement.appendChild(back);

    cardElement.addEventListener("click", () => {
        if (lockBoard) return;
        if (flippedCards.includes(cardElement)) return;
        if (cardElement.classList.contains("matched")) return; 
        if (flippedCards.length >= 2) return;

        flipSound.play();
        cardElement.style.transform = "rotateY(0deg)";
        flippedCards.push(cardElement);

        if (flippedCards.length === 2) {
            lockBoard = true;
            checkMatch();
        }
    });

    container.appendChild(cardElement);
});