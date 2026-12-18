import {
    displayMight,
    displayPollen,
    displayPrayer,
    displayAgility,
    displayReputation,
    displayCurrentHealth,
    displayCurrentMysticism,
    gameData,
    playerCoordinates,
    displayMaxHealth,
    displayMaxMysticism,
    parseLevelData, levelName
} from "./data/gameData.js";
import { mapRender } from "./mapRender.js";
import { QuestJournalUpdater } from "./QuestJournalUpdater.js";
import { AdventureLog } from "./AdventureLog.js";
import { updateCurrentLocationStatus } from "./data/levels/locationDataManager.js";
import { updateCurrentActivatorStatus } from "./activatorHandler.js";
import { updateCurrentTeleportStatus } from "./teleportHandler.js";
import { updateCurrentTrapStatuses } from "./trapHandler.js";
import { updateCurrentDoorStatus } from "./doorHandler.js";
import { updateCurrentSpecialEventStatus } from "./specialEventsHandler.js";
import { updateCurrentNpcStatus } from "./npcHandler.js";

const adventureLogHandler = new AdventureLog();
let locationName = document.querySelector(".location-name");

export async function loadGame() {
    if (gameData.isEventActive) {
        adventureLogHandler.appendFailMessage("Cannot load now.");
        return;
    }

    try {
        const payload = await window.api.loadGame();

        if (payload.version !== 1) {
            throw new Error("Unsupported save version");
        }

        Object.assign(gameData, payload.data);

        updatePlayerCharacteristics(
            displayMight,
            displayReputation,
            displayPrayer,
            displayAgility,
            displayPollen
        );
        updateCurrentLocationStatus();
        updateCurrentActivatorStatus();
        updateCurrentTeleportStatus();
        updateCurrentTrapStatuses();
        updateCurrentDoorStatus();
        updateCurrentNpcStatus();
        updatePlayerHealthAndMysticism();
        updatePlayerCurrentHealthAndMysticism();
        updateCurrentSpecialEventStatus();
        let loadedX = gameData.playerCoordinates.x;
        let loadedY = gameData.playerCoordinates.y;

        parseLevelData(gameData.currentLocation) // id
        locationName.textContent = levelName;

        updatePlayerPosition(loadedX, loadedY);

        let journalUpdater = new QuestJournalUpdater();
        journalUpdater.loadSeenQuests(gameData.quests);

        adventureLogHandler.clearAdventureLog();
        adventureLogHandler.appendSuccessfulMessage("Game loaded.");

        console.log("Game successfully loaded:", gameData);
    } catch (error) {
        console.log("Failed to load game:", error);
        adventureLogHandler.appendFailMessage("Load failed.");
    }
}

document.addEventListener("loadGameFromMenu", loadGame);

function updatePlayerPosition(loadedX, loadedY) {
    gameData.playerCoordinates.x = loadedX;
    gameData.playerCoordinates.y = loadedY;
    playerCoordinates.x = gameData.playerCoordinates.x;
    playerCoordinates.y = gameData.playerCoordinates.y;
    mapRender();
}

function updatePlayerCharacteristics(displayMight, displayReputation, displayPrayer, displayAgility, displayPollen) {
    displayMight.textContent = gameData.playerCharacteristics.might;
    displayReputation.textContent = gameData.playerCharacteristics.reputation;
    displayPrayer.textContent = gameData.playerCharacteristics.prayer;
    displayAgility.textContent = gameData.playerCharacteristics.agility;
    displayPollen.textContent = gameData.pollen;
}

function updatePlayerHealthAndMysticism() {
    displayMaxHealth.textContent = gameData.health;
    displayMaxMysticism.textContent = gameData.mysticism;
}

function updatePlayerCurrentHealthAndMysticism() {
    displayCurrentHealth.textContent = gameData.currentHealth;
    displayCurrentMysticism.textContent = gameData.currentMysticism;
}