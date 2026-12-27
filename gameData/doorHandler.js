import { doorData } from "./data/doorData.js";
import { gameData, levelData } from "./data/gameData.js";
import { endEvent, hasSeenEvent, hasSpecialRequirements, markEventSeen } from "./helperFunctions.js";
import { ChangeStats } from "./ChangeStats.js";
import { AdventureLog } from "./AdventureLog.js";

let currentDoorData = doorData;

const doorWindow = document.querySelector(".door-box");
const doorDescription = document.querySelector(".door-description");
const doorOptions = document.querySelector(".door-options");

const adventureLogHandler = new AdventureLog();
const statChanger = new ChangeStats();

let reward;

export function accessDoor(x, y) {
    const doors = [...(levelData.tileData.doors) || []];

    const doorTile = doors.find(doorTile => doorTile.x === x && doorTile.y === y);

    const doorId = doorTile.id;

    let status;

    if (!hasSeenEvent(doorId)) {
        const door = currentDoorData.doors.find(door => door.id === doorId);

        if (door.requirements) {
            return hasSpecialRequirements(door);
        }

        const unlockButton = createActionButton("unlock");
        const bashButton = createActionButton("bash");
        const leaveButton = createActionButton("leave");

        doorWindow.classList.remove("hidden");
        doorDescription.className = "event-text-color";

        gameData.isEventActive = true;

        if (door.isLocked) {
            doorDescription.textContent = door.description + " It is locked.";

            unlockButton.classList.remove("hidden");
            bashButton.classList.remove("hidden");
            leaveButton.classList.remove("hidden");

            unlockButton.onclick = () => {
                let isUnlocked = canPickLock(gameData.playerCharacteristics.agility, door.isLocked);
                if (isUnlocked) {
                    reward = calculateDoorReward(door);
                    door.isLocked = "";
                    status = "unlocked";
                    unlockButton.classList.add("hidden");
                    bashButton.classList.add("hidden");

                    resolveDoorEncounter(door, doorId, status, doorDescription, doorOptions, doorWindow, reward, door.script);
                    adventureLogHandler.appendSuccessfulMessage("You successfully unlocked the door. You gained " + reward.pollen + " pollen grains.");
                } else {
                    adventureLogHandler.appendFailMessage("You failed to unlock the door.");
                    doorTile.type = "unwalkable";
                    return false;
                }
            }

            bashButton.onclick = () => {
                let isBashed = canBashDoor(gameData.playerCharacteristics.might, door.isLocked);
                if (isBashed) {
                    reward = calculateDoorReward(door);
                    door.isLocked = "";
                    status = "bashed";
                    unlockButton.classList.add("hidden");
                    bashButton.classList.add("hidden");

                    resolveDoorEncounter(door, doorId, status, doorDescription, doorOptions, doorWindow, reward, door.script);
                    adventureLogHandler.appendSuccessfulMessage("You bashed the door with all your might. You gained " + reward.pollen + " pollen grains.");
                } else {
                    adventureLogHandler.appendFailMessage("You are too weak to bash this door.");
                    doorTile.type = "unwalkable";
                    return false;
                }
            }

            leaveButton.onclick = () => {
                gameData.isEventActive = false;
                doorWindow.classList.add("hidden");
                doorDescription.textContent = "";
                doorOptions.textContent = "";
            }
        } else {
            reward = calculateDoorReward(door);
            resolveDoorEncounter(door, doorId, status, doorDescription, doorOptions, doorWindow, reward, door.script);
        }
    } else {
        return true;
    }
}

export function canPickLock(agility, lock) {
    return (agility + Math.floor(Math.random() * agility)) > lock;
}

export function canBashDoor(might, lock) {
    return (might + Math.floor(Math.random() * might)) > lock;
}

function resolveDoorEncounter(door, doorId, status, doorDescription, doorOptions, doorWindow, reward, doorScript = null) {
    endEvent(doorId, status, doorDescription, doorOptions, doorWindow, "door", doorScript);
    statChanger.changeStats(reward);
    markEventSeen(doorId);
    gameData.isEventActive = false;
}

function calculateDoorReward(door) {
    let quantity = door.isLocked ? Math.floor(Math.random() * door.isLocked) + 1 : 0
    return {
        "pollen": quantity
    }
}

function createActionButton(type) {
    const button = document.createElement("button");
    button.classList.add("door-button", "hidden", `${type}-button`);
    if (type === "unlock") {
        button.textContent = "Unlock";
    }
    if (type === "bash") {
        button.textContent = "Bash";
    }
    if (type === "leave") {
        button.textContent = "Leave";
    }
    doorOptions.prepend(button);
    return button;
}

export function saveCurrentDoorStatus() {
    gameData.currentDoorStatuses = currentDoorData;
}

export function updateCurrentDoorStatus() {
    currentDoorData = gameData.currentDoorStatuses;
}