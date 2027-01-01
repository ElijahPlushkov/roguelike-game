import {
    gameData, journalClose, levelData, playerCoordinates,
    parseLevelData, player, stationaryEnemies, armorType
} from "./data/gameData.js";
import { initEvent } from "./eventHandler.js";
import { mapRender } from "./mapRender.js";
import { initDialogue } from "./dialogueHandler.js";
import { initCombat } from "./combatHandler.js";
import { accessDoor } from "./doorHandler.js";
import { initNpc } from "./npcHandler.js";
import { hasSeenEvent, markEventSeen } from "./helperFunctions.js";
import { saveGame } from "./saveGame.js";
import { loadGame } from "./loadGame.js";
import { QuestJournalUpdater } from "./QuestJournalUpdater.js";
import { handleDeath } from "./deathHandler.js";
import { handleLocationAccess, changeLocation } from "./locationHandler.js";
import { AdventureLog } from "./AdventureLog.js";
import { initTrap, isTrapDetected } from "./trapHandler.js";
import { displayStaticEvent, removeStaticEvent } from "./staticEventsHandler.js";
import { initActivator, isActivatorDetected } from "./activatorHandler.js";
import { initTeleport } from "./teleportHandler.js";
import { PrayerBook } from "./PrayerBook.js";
import { initAltar } from "./altarHandler.js";
import { armorData } from "./data/armorData.js";

export let previousCoordinates = {
    x: 0,
    y: 0
}

const adventureLogHandler = new AdventureLog();
const journalUpdater = new QuestJournalUpdater();
const prayerBookUpdater = new PrayerBook();

export function initializeGame() {
    parseLevelData("chyceen-borderlands");

    // displaying prayers in the prayer book
    prayerBookUpdater.displayPrayers();

    document.querySelectorAll(".prayer-book-prayer").forEach(prayer => {
        prayer.addEventListener('click', () => {
            const spellId = prayer.id;
            prayerBookUpdater.invokePrayer(spellId);
        });
    });

    initializeMovement();
}

export function initializeMovement() {
    //movement
    document.addEventListener("keydown", (e) => {
        checkDeathConditions();
        if (gameData.isEventActive) {
            return;
        }

        removeStaticEvent();

        let dx = 0, dy = 0;

        switch (e.key) {
            case "w":
                dy = -1;
                break;
            case "s":
                dy = 1;
                break;
            case "a":
                dx = -1;
                break;
            case "d":
                dx = 1;
                break;

            case "ц":
                dy = -1;
                break;
            case "ы":
                dy = 1;
                break;
            case "ф":
                dx = -1;
                break;
            case "в":
                dx = 1;
                break;
            default:
                return;
        }

        previousCoordinates = {
            x: playerCoordinates.x,
            y: playerCoordinates.y
        }

        const newX = playerCoordinates.x + dx;
        const newY = playerCoordinates.y + dy;

        scanSurroundingsForDangers(newX - 1, newY);
        scanSurroundingsForDangers(newX + 1, newY);
        scanSurroundingsForDangers(newX, newY - 1);
        scanSurroundingsForDangers(newX, newY + 1);

        if (isWalkable(newX, newY)) {
            playerCoordinates.x = newX;
            playerCoordinates.y = newY;
            gameData.playerCoordinates.x = newX;
            gameData.playerCoordinates.y = newY;
            mapRender();
            checkForAnyEvent(playerCoordinates.x, playerCoordinates.y);
        }

        stationaryEnemies.forEach(enemy => {
            enemy.detectPlayer();
        });

    });
}

function  findAllEvents() {
    return [
        ...(levelData.tileData.events || []),
        ...(levelData.tileData.dialogues || []),
        ...(levelData.tileData.enemies || []),
        ...(levelData.tileData.npcs || []),
        ...(levelData.tileData.locations || []),
        ...(levelData.tileData.transitionDoors || []),
        ...(levelData.tileData.traps || []),
        ...(levelData.tileData.staticEvents || []),
        ...(levelData.tileData.activators || []),
        ...(levelData.tileData.teleports || []),
        ...(levelData.tileData.altars || [])
    ]
}

function scanSurroundingsForDangers(x, y) {
    const newEvent = findAllEvents().find(event => event.x === x && event.y === y);

    if (newEvent) {
        if (newEvent.type === "enemy" && newEvent.aggressive) {
            const enemyId = newEvent.id;
            const enemyType = newEvent.enemyType;
            let enemyRace = newEvent.race || "";
            if (!hasSeenEvent(enemyId)) {
                initCombat(enemyId, enemyType, {x: newEvent.x, y: newEvent.y}, enemyRace);
            }
        }
        if (newEvent.type === "trap") {
            const trapId = newEvent.id;
            isTrapDetected(x, y, trapId);
        }
        if (newEvent.type === "activator") {
            const activatorId = newEvent.id;
            isActivatorDetected(x, y, activatorId);
        }
    }
}

function checkForAnyEvent(x, y) {
    const newEvent = findAllEvents().find(event => event.x === x && event.y === y);

    if (newEvent) {

        if (newEvent.type === "event") {
            const eventId = newEvent.id;
            if (!hasSeenEvent(eventId)) {
                initEvent(eventId);
                markEventSeen(eventId);
            }
        }

        if (newEvent.type === "dialogue") {
            const dialogueId = newEvent.id;
            if (!hasSeenEvent(dialogueId)) {
                initDialogue(dialogueId, gameData.stateKey);
                markEventSeen(dialogueId);
            }
        }

        if (newEvent.type === "enemy") {
            let enemyId = newEvent.id;
            let enemyType = newEvent.enemyType;
            let enemyRace = newEvent.race || "";
            if (!hasSeenEvent(enemyId)) {
                initCombat(enemyId, enemyType, {x: newEvent.x, y: newEvent.y}, enemyRace);
            }
        }

        if (newEvent.type === "npc") {
            const npcId = newEvent.id;
            gameData.isEventActive = true;
            initNpc(npcId, {x: newEvent.x, y: newEvent.y});
        }

        if (newEvent.type === "location") {
            const locationId = newEvent.id;
            handleLocationAccess(locationId, {x: newEvent.x, y: newEvent.y});
        }

        if (newEvent.type === "transitionDoor") {
            let transitionTo = newEvent.transitionTo;
            let spawnPosition = newEvent.spawnPosition;
            changeLocation(transitionTo, spawnPosition);
        }

        if (newEvent.type === "trap") {
            const trapId = newEvent.id;
            if (!hasSeenEvent(trapId)) {
                initTrap(trapId, x, y);
            } else {
                return
            }
        }

        if (newEvent.type === "staticEvent") {
            const staticEventId = newEvent.id;
            displayStaticEvent(staticEventId);
        }

        if (newEvent.type === "activator") {
            const activatorId = newEvent.id;
            initActivator(activatorId);
        }

        if (newEvent.type === "teleport") {
            const teleportId = newEvent.id;
            const teleportCoordinates = {x: newEvent.x, y: newEvent.y};
            initTeleport(teleportId, teleportCoordinates);
        }

        if (newEvent.type === "altar") {
            const altarId = newEvent.id;
            initAltar(altarId);
        }
    }
}

function isWalkable(x, y) {
    let tiles = document.querySelectorAll(".tile");
    let currentTile;

    tiles.forEach(tile => {
        if (parseInt(tile.dataset.x) === x && parseInt(tile.dataset.y) === y) {
            currentTile = tile;
        }
    });

    if (currentTile.dataset.walkable === "false") {
        adventureLogHandler.appendFailMessage("You can't walk here!");
        return false;
    }
    if (currentTile.dataset.type === "door") {
        return accessDoor(x, y);
    }
    return true;
}

function checkDeathConditions() {
    if (player.getMight() <= -3) {
        handleDeath();
    }
    if (player.currentHealth <= 0) {
        handleDeath();
    }
}

function isRequirementPassed(requirements, event) {
    let currentEvent = gameData.eventOutcomes.find(currentEvent => currentEvent.event === event);

    if (currentEvent) {
        if (currentEvent.outcome === requirements.eventOutcome) {
            return true;
        }
        adventureLogHandler.appendRejectionMessage(event);
        return false;
    }

    for (const [key, value] of Object.entries(requirements)) {
        if (gameData.playerCharacteristics[key] < value) {
            adventureLogHandler.appendRejectionMessage(event);
            return false;
        }
    }
    return true;
}

//menu buttons
const saveGameButton = document.getElementById("saveGame");
saveGameButton.addEventListener("click", saveGame);

const loadGameButton = document.getElementById("loadGame");
loadGameButton.addEventListener("click", loadGame);

const quitGameButton = document.getElementById("quitGame");
quitGameButton.addEventListener("click", quitGame);

function quitGame() {
    window.api.quitGame();
}

// quest journal
const questJournal = document.getElementById("questJournal");

questJournal.addEventListener("click", () => {
    journalUpdater.toggleJournal();
});

journalClose.addEventListener("click", () => {
    journalUpdater.closeJournal();
});

//prayer book
const prayerBook = document.getElementById("prayerBook");

prayerBook.addEventListener("click", () => {
    prayerBookUpdater.togglePrayersBook();
});

const prayerBookClose = document.querySelector(".prayer-book-close");
prayerBookClose.addEventListener("click", () => {
   prayerBookUpdater.closePrayersBook();
});

displayArmorType();

function displayArmorType() {
    let currentArmor = armorData.armors.find(armor => armor.id === gameData.armor);
    if (currentArmor) {
        let type = currentArmor.type;
        if (type === "clothes") {
            armorType.textContent = " (C)";
        } else if ( type === "light") {
            armorType.textContent = " (L)";
        } else if (type === "medium") {
            armorType.textContent = " (M)";
        } else if (type === "heavy") {
            armorType.textContent = " (H)";
        }
    } else {
        armorType.textContent = " (U)";
    }
}