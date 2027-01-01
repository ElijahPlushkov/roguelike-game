import { trapData } from "./data/trapData.js";
import { displayCurrentHealth, displayCurrentMysticism, gameData, player } from "./data/gameData.js";
import { changeTileType } from "./mapHandler.js";
import { AdventureLog } from "./AdventureLog.js";
import { endEvent, markEventSeen } from "./helperFunctions.js";
import { ChangeStats } from "./ChangeStats.js";

const adventureLogHandler = new AdventureLog();
const statChanger = new ChangeStats();

const trapWindow = document.querySelector(".trap-box");
const trapDescription = document.querySelector(".trap-description");
const trapOptions = document.querySelector(".trap-options");

let currentTrapData = trapData;
let reward;

const difficultyValue = {
    "harmless": [1, 10],
    "weak": [10, 20],
    "average": [20, 30],
    "tough": [30, 40],
    "hazardous": [40, 50],
    "lethal": [50, 60],
    "legendary": [60, 100]
};

export function initTrap(trapId, x, y) {
    let trap = currentTrapData.traps.find(trap => trapId === trap.id);
    let trapEffect = randomizeTrapEffect(trap);
    const [key, value] = Object.entries(trapEffect)[0];

    if (trap.active && !trap.detected) {
        applyEffect(trapEffect);
        trap.detected = true;
        trap.active = false;
        changeTileType(x, y, ".");
        adventureLogHandler.appendFailMessage("You fall into a trap. You lose: " + Math.abs(value) + " " + key + ".");
        resolveTrapEncounter(trap, trapId, "triggered", trapDescription, trapOptions, trapWindow);
    } else if (trap.active && trap.detected) {
        gameData.isEventActive = true;
        trapWindow.classList.remove("hidden");
        trapDescription.className = "event-text-color";
        trapDescription.textContent = "Do you want to disarm the trap?";

        const disarmButton = createActionButton("disarm");
        const leaveButton = createActionButton("leave");

        disarmButton.onclick = () => {
            if (canDisarm(trap)) {
                trap.active = false;
                changeTileType(x, y, ".");
                reward = calculateTrapReward(trap);
                resolveTrapEncounter(trap, trapId, "disarmed", trapDescription, trapOptions, trapWindow);
                adventureLogHandler.appendSuccessfulMessage("You disarmed the trap. You gained " + reward.pollen + " pollen grains.");
            } else {
                applyEffect(trapEffect);
                trap.active = false;
                changeTileType(x, y, ".");
                resolveTrapEncounter(trap, trapId, "triggered", trapDescription, trapOptions, trapWindow);
                adventureLogHandler.appendFailMessage("You failed to disarm the trap. You lose: " + Math.abs(value) + " " + key + ".");
            }
        }

        leaveButton.onclick = () => {
            gameData.isEventActive = false;
            trapWindow.classList.add("hidden");
            trapDescription.textContent = "";
            trapOptions.textContent = "";
        }
    }
}

function resolveTrapEncounter(trap, trapId, status, trapDescription, trapOptions, trapWindow) {
    endEvent(trapId, status, trapDescription, trapOptions, trapWindow, "trap");
    if (status === "disarmed") {
        statChanger.changeStats(reward);
    }
    markEventSeen(trapId);
    gameData.isEventActive = false;
}

function canDisarm(trap) {
    const [min, max] = difficultyValue[trap.difficulty];
    return (player.getAgility() + Math.floor(Math.random() * player.getLuck())) >= Math.floor(Math.random() * (max - min + 1)) + min;
}

export function isTrapDetected(x, y, trapId) {
    let isDetected;
    let trap = currentTrapData.traps.find(trap => trapId === trap.id);
    isDetected = randomizeTrapDifficulty(trap.difficulty) <= player.prayer;
    if (isDetected) {
        if (!trap.active) {
            changeTileType(x, y, ".");
        } else {
            trap.detected = true;
            adventureLogHandler.appendFailMessage("You see a trap!");
            changeTileType(x, y, "⁜");
        }
    }
    return isDetected;
}

function applyEffect(effect) {
    const attributes = ["might", "agility", "prayer", "reputation", "luck"];

    for (const [key, value] of Object.entries(effect)) {
        if (key === "health") {
            player.setCurrentHealth(player.getCurrentHealth() - value);
            gameData.currentHealth = player.currentHealth;
            displayCurrentHealth.textContent = player.currentHealth;
        }
        if (key === "mysticism") {
            player.setCurrentMysticism(player.getCurrentMysticism() - value);
            gameData.currentMysticism = player.currentMysticism;
            displayCurrentMysticism.textContent = player.currentMysticism;
        }
        if (attributes.includes(key)) {
            let statChanger = new ChangeStats();
            statChanger.changeStats(effect);
        }
    }
}

function calculateTrapReward(trap) {
    const [min, max] = difficultyValue[trap.difficulty];
    let reward = Math.floor((Math.floor(Math.random() * (max - min + 1)) + min) * 0.25);
    return {
        "pollen": reward
    }
}

function randomizeTrapDifficulty(trapDifficulty) {
    const [min, max] = difficultyValue[trapDifficulty];
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomizeTrapEffect(trap) {
    let trapDifficulty = trap.difficulty;
    let damageType = trap.damageType;
    const [min, max] = difficultyValue[trapDifficulty];

    if (damageType === "physical") {
        let damage = Math.floor(Math.random() * (max - min + 1)) + min;
        return {"health": damage}
    } else if (damageType === "magical") {
        let damage = Math.floor(Math.random() * (max - min + 1)) + min;
        return {"mysticism": damage}
    } else {
        const characteristics = Object.keys(gameData.playerCharacteristics);
        let key = characteristics[Math.floor(Math.random() * characteristics.length)];
        let damage = Math.floor(Math.random() * 3) + 1; //TODO think more about it
        return {[key]: -damage}
    }
}

function createActionButton(type) {
    const button = document.createElement("button");
    button.classList.add("trap-button", `${type}-button`);
    if (type === "leave") {
        button.textContent = "Leave";
    } else {
        button.textContent = "Disarm";
    }
    trapOptions.append(button);
    return button;
}

export function saveCurrentTrapStatuses() {
    gameData.currentTrapStatuses = currentTrapData;
}

export function updateCurrentTrapStatuses() {
    currentTrapData = gameData.currentTrapStatuses;
}