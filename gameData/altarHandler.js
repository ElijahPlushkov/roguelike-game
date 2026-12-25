import { altarData } from "./data/altarData.js";
import { displayCurrentHealth, displayCurrentMysticism, displayPollen, gameData, player } from "./data/gameData.js";
import { prayerData } from "./data/prayerData.js";
import { PrayerBook } from "./PrayerBook.js";

const prayerBookUpdater = new PrayerBook();

const altarWindow = document.querySelector(".altar-box");
const altarDescription = document.querySelector(".altar-description");
const altarOptions = document.querySelector(".altar-options");

let prayerButton;
let questButton;
let restoreHealthButton;
let restoreMysticismButton;
let leaveButton;

let availablePrayerName;
let availablePrayerCost;
let restoreHealthCost;
let restoreMysticismCost;

export function initAltar(id) {
    gameData.isEventActive = true;
    let altar = altarData.altars.find(altar => altar.id === id);

    altarWindow.classList.remove("hidden");
    if (altar.isFunctioning) {
        altarDescription.textContent = "Thou seest an altar devoted to " + altar.deity + ". What is thy request?";

        if (altar.prayer && !gameData.prayers.find(prayer => altar.prayer === prayer)) {
            let prayer = prayerData.prayers.find(prayer => altar.prayer === prayer.id)
            availablePrayerName = prayer.name;
            availablePrayerCost = calculatePrayerCost();
            prayerButton = createAltarButtons("prayer");
            prayerButton.onclick = () => {
                learnPrayer(altar.prayer, prayer.requirement);
            }
        }

        if (altar.quest) {
            questButton = createAltarButtons("quest");
        }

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

function learnPrayer(newPrayerId, requirement) {
    if (player.getPrayer() >= requirement) {
        if (player.getPollen() >= availablePrayerCost) {
            decreasePollen(availablePrayerCost);

            gameData.prayers.push(newPrayerId);
            prayerBookUpdater.addNewPrayer(newPrayerId);

            altarDescription.textContent = "Thee hath learnt a new prayer.";
            prayerButton.remove();
        } else {
            altarDescription.textContent = "Thou hast not enough pollen grains.";
        }
    } else {
        altarDescription.textContent = "Thou art not pious enough to learn this prayer.";
    }
}

function calculatePrayerCost() {
    return 5; // TODO think of how to actually calculate it
}

function restoreHealth() {
    if (player.getPollen() >= restoreHealthCost) {
        decreasePollen(restoreHealthCost);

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
        decreasePollen(restoreMysticismCost);

        player.setCurrentMysticism(player.getMysticism());
        gameData.currentMysticism = player.getMysticism();
        displayCurrentMysticism.textContent = player.getMysticism();
        altarDescription.textContent = "Thy mysticism is restored.";
        restoreMysticismButton.remove();
    } else {
        altarDescription.textContent = "Thou hast not enough pollen grains.";
    }
}

function decreasePollen(numberTakeAway) {
    player.setPollen(player.getPollen() - numberTakeAway);
    gameData.pollen = player.getPollen();
    displayPollen.textContent = player.getPollen();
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
    if (type === "prayer") {
        button.textContent = "Learn a new prayer: " + availablePrayerName + " (" + availablePrayerCost + ")";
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