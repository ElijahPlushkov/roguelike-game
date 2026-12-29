import { gameData, player } from "./data/gameData.js";
import { AdventureLog } from "./AdventureLog.js";
import { saveCurrentLocationStatus } from "./data/levels/locationDataManager.js";
import { saveCurrentActivatorStatus } from "./activatorHandler.js";
import { saveCurrentTeleportStatus } from "./teleportHandler.js";
import { saveCurrentTrapStatuses } from "./trapHandler.js";
import { saveCurrentDoorStatus } from "./doorHandler.js";
import { saveCurrentSpecialEventStatus } from "./specialEventsHandler.js";
import { saveCurrentNpcStatus } from "./npcHandler.js";
import { saveCurrentFactionStatuses } from "./factionHandler.js";

const adventureLogHandler = new AdventureLog();

export async function saveGame() {
    if (gameData.isEventActive) {
        adventureLogHandler.appendFailMessage("Cannot save now.");
        return;
    }

    try {
        saveCurrentLocationStatus();
        saveCurrentActivatorStatus();
        saveCurrentTeleportStatus();
        saveCurrentTrapStatuses();
        saveCurrentDoorStatus();
        saveCurrentNpcStatus();
        saveHealthAndMysticism();
        saveCurrentHealthAndMysticism();
        saveCurrentSpecialEventStatus();
        saveCurrentFactionStatuses();
        await window.api.saveGame(gameData);
        adventureLogHandler.appendSuccessfulMessage("Game saved.");
    } catch (err) {
        console.error(err);
        adventureLogHandler.appendFailMessage("Save failed.");
    }
}

function saveHealthAndMysticism() {
    gameData.health = player.getHealth();
    gameData.mysticism = player.getMysticism();
}

function saveCurrentHealthAndMysticism() {
    gameData.currentHealth = player.getCurrentHealth();
    gameData.currentMysticism = player.getCurrentMysticism();
}