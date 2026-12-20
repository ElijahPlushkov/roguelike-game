import { altarData } from "./data/altarData.js";
import { displayCurrentHealth, displayCurrentMysticism, displayPollen, gameData, player } from "./data/gameData.js";

const altarWindow = document.querySelector(".altar-box");
const altarDescription = document.querySelector(".altar-description");
const altarOptions = document.querySelector(".altar-options");
let prayersButton;
let questButton;
let restoreHealthButton;
let restoreMysticismButton;
let leaveButton;

let restoreHealthCost;
let restoreMysticismCost;

export function initAltar(id) {
    gameData.isEventActive = true;
    let altar = altarData.altars.find(altar => altar.id === id);

    altarWindow.classList.remove("hidden");
    if (altar.isFunctioning) {
        altarDescription.textContent = "Thou seest an altar devoted to " + altar.deity + ". What is thy request?";
        prayersButton = createAltarButtons("prayers");
        questButton = createAltarButtons("quest");
        if (player.getCurrentHealth() < player.getHealth()) {
            restoreHealthCost = calculateRestoreHealthCost();
            restoreHealthButton = createAltarButtons("health");

            restoreHealthButton.onclick = () => {
                restoreHealth();
            }
        }
        if (player.getCurrentMysticism() < player.getMysticism()) {
            restoreMysticismCost = calculateRestoreMysticismCost();
            restoreMysticismButton = createAltarButtons("mysticism");

            restoreMysticismButton.onclick = () => {
                restoreMysticism();
            }
        }
        leaveButton = createAltarButtons("leave");
    } else {
        altarDescription.textContent = "This altar is abandoned. Restore it and be granted a divine boon.";
        leaveButton = createAltarButtons("leave");
    }

    leaveButton.onclick = () => {
        gameData.isEventActive = false;
        altarWindow.classList.add("hidden");
        altarDescription.textContent = "";
        altarOptions.textContent = "";
    }
}

function restoreHealth() {
    if (player.getPollen() >= restoreHealthCost) {
        player.setPollen(player.getPollen() - restoreHealthCost);
        gameData.pollen = player.getPollen();
        displayPollen.textContent = player.getPollen();

        player.setCurrentHealth(player.getHealth());
        gameData.currentHealth = player.getHealth();
        displayCurrentHealth.textContent = player.getHealth();
        altarDescription.textContent = "Thy health is restored.";
        restoreHealthButton.remove();
    } else {
        altarDescription.textContent = "Thou hast not enough pollen grains.";
    }
}

function restoreMysticism() {
    if (player.getPollen() >= restoreMysticismCost) {
        player.setPollen(player.getPollen() - restoreMysticismCost);
        gameData.pollen = player.getPollen();
        displayPollen.textContent = player.getPollen();

        player.setCurrentMysticism(player.getMysticism());
        gameData.currentMysticism = player.getMysticism();
        displayCurrentMysticism.textContent = player.getMysticism();
        altarDescription.textContent = "Thy mysticism is restored.";
        restoreMysticismButton.remove();
    } else {
        altarDescription.textContent = "Thou hast not enough pollen grains.";
    }
}

function calculateRestoreHealthCost() {
    return player.getHealth() - player.getCurrentHealth();
}

function calculateRestoreMysticismCost() {
    return player.getMysticism() - player.getCurrentMysticism();
}

function createAltarButtons(type) {
    const button = document.createElement("button");
    button.classList.add("option-button");
    if (type === "prayers") {
        button.textContent = "Learn a new prayer.";
    } else if (type === "quest") {
        button.textContent = "Take a holy quest.";
    } else if (type === "health") {
        button.textContent = "Restore health. Cost: " + restoreHealthCost + ".";
    } else if (type === "mysticism") {
        button.textContent = "Restore mysticism. Cost: " + restoreMysticismCost + ".";
    } else {
        button.textContent = "Leave."
    }
    altarOptions.append(button);
    return button;
}