import { loadGame } from "./loadGame.js";
import { initEvent } from "./eventHandler.js";
import { markEventSeen } from "./helperFunctions.js";
import { initializeGame, initializeMovement } from "./mainHandler.js";

const newGameMenu = document.getElementById("newGameMenu");
const loadGameButtonMenu = document.getElementById("loadGameMenu");
const quitGameButtonMenu = document.getElementById("quitGameMenu");

const menu = document.getElementById("menu");

const mainMenu = document.getElementById("mainMenu");
const gameView = document.getElementById("gameView");

newGameMenu.addEventListener("click", startNewGame);
loadGameButtonMenu.addEventListener("click", loadGameMenu);
quitGameButtonMenu.addEventListener("click", quitGame);

menu.addEventListener("click", exitToMainMenu);

function startNewGame() {
    sessionStorage.setItem("startNewGame", "true");
    window.location.reload();
}

document.addEventListener("DOMContentLoaded", () => {
    const startNewGame = sessionStorage.getItem("startNewGame");

    if (startNewGame) {
        sessionStorage.removeItem("startNewGame");

        mainMenu.classList.add("hidden");
        gameView.classList.remove("hidden");

        initializeGame();

        initEvent("starting-message");
        markEventSeen("starting-message");
    }
});

async function loadGameMenu() {
    mainMenu.classList.add("hidden");
    gameView.classList.remove("hidden");
    await loadGame();
    initializeMovement();
}

function quitGame() {
    window.api.quitGame();
}

function exitToMainMenu() {
    gameView.classList.add("hidden");
    mainMenu.classList.remove("hidden");
    window.location.reload();
}