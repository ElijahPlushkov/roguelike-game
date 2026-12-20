import { doorData } from "./data/doorData.js";
import { gameData, levelData } from "./data/gameData.js";
import { endEvent, hasSeenEvent, hasSpecialRequirements, markEventSeen } from "./helperFunctions.js";
import { ChangeStats } from "./ChangeStats.js";
import { AdventureLog } from "./AdventureLog.js";
import { canBashDoor, canPickLock } from "./locationHandler.js";

let currentDoorData = doorData;

const doorWindow = document.querySelector(".door-box");
const doorDescription = document.querySelector(".door-description");
const doorOptions = document.querySelector(".door-options");

const adventureLogHandler = new AdventureLog();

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
        if (door.isLocked) {
            doorDescription.textContent = door.description + " It is locked.";
        } else {
            doorDescription.textContent = door.description;
        }

        gameData.isEventActive = true;

        //check if the player can enter the door
        if (door.isLocked) {
            unlockButton.classList.remove("hidden");
            bashButton.classList.remove("hidden");
            leaveButton.classList.remove("hidden");

            unlockButton.onclick = () => {
                let isUnlocked = canPickLock(gameData.playerCharacteristics.agility, door.isLocked);
                if (isUnlocked) {
                    door.isLocked = "";
                    status = "unlocked";
                    unlockButton.classList.add("hidden");
                    bashButton.classList.add("hidden");
                    adventureLogHandler.appendSuccessfulMessage("You successfully unlocked the door. You gained " + door.reward.pollen + " pollen grains.");

                    resolveDoorEncounter(door, doorId, status, doorDescription, doorOptions, doorWindow, door.script);
                } else {
                    adventureLogHandler.appendFailMessage("You failed to unlock the door.");
                    doorTile.type = "unwalkable";
                    return false;
                }
            }

            bashButton.onclick = () => {
                let isBashed = canBashDoor(gameData.playerCharacteristics.might, door.isLocked);
                if (isBashed) {
                    door.isLocked = "";
                    status = "bashed";
                    unlockButton.classList.add("hidden");
                    bashButton.classList.add("hidden");
                    adventureLogHandler.appendSuccessfulMessage("You bashed the door with all your might. You gained " + door.reward.pollen + " pollen grains.");

                    resolveDoorEncounter(door, doorId, status, doorDescription, doorOptions, doorWindow, door.script);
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
            resolveDoorEncounter(door, doorId, status, doorDescription, doorOptions, doorWindow, door.script);
        }
    } else {
        return true;
    }
}

function resolveDoorEncounter(door, doorId, status, doorDescription, doorOptions, doorWindow, doorScript = null) {
    endEvent(doorId, status, doorDescription, doorOptions, doorWindow, "door", doorScript);
    const reward = door.reward;
    let statChanger = new ChangeStats();
    statChanger.changeStats(reward);
    markEventSeen(doorId);
    gameData.isEventActive = false;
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