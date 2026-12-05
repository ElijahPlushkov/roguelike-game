import { gameData, specialMessageDescription, specialMessageOptions, specialMessageWindow } from "./data/gameData.js";
import { createContinueButton, updateGameProgress } from "./helperFunctions.js";
import { specialEventData, collectionQuests } from "./data/specialEventData.js";

export function initSpecialEvent(id) {
    let specialEvent = specialEventData.specialEvents.find(specialEvent => specialEvent.id === id);
    if (specialEvent) {
        if (!specialEvent.hasOccurred) {
            specialEvent.script();
            specialEvent.hasOccurred = true;
            updateGameProgress(id, "completed", "specialEvent")
        } else {
            return;
        }
    } else {
        return;
    }
}

export function initCollectionQuests() {
    for (const questId of collectionQuests) {
        let specialEvent = specialEventData.specialEvents.find(specialEvent => specialEvent.id === questId);

        if (!specialEvent || specialEvent.hasOccurred) continue;

        let canOccur = specialEvent.script();
        if (canOccur) {
            specialEvent.hasOccurred = true;
            updateGameProgress(specialEvent.id, "completed", "specialEvent")
        } else {
            continue;
        }
    }
}

export function displaySpecialMessage(message) {
    gameData.isEventActive = true;
    specialMessageWindow.classList.remove("hidden");
    specialMessageDescription.textContent = message;

    let continueButton = createContinueButton();
    specialMessageOptions.prepend(continueButton);

    continueButton.addEventListener("click", () => {
        gameData.specialMessage = "";
        specialMessageWindow.classList.add("hidden");
        gameData.isEventActive = false;
    });
}

// saving and loading special events
const SAVED_SPECIAL_EVENTS_FIELDS = ["id", "hasOccurred"];

export function saveCurrentSpecialEventStatus() {
    gameData.currentSpecialEventStatuses = specialEventData.specialEvents.map(event => {
        const state = {};
        for (const key of SAVED_SPECIAL_EVENTS_FIELDS) {
            state[key] = event[key];
        }
        return state;
    })
}

export function updateCurrentSpecialEventStatus() {
    const saved = gameData.currentSpecialEventStatuses;
    if (!Array.isArray(saved)) return;

    for (const savedState of saved) {
        const def = specialEventData.specialEvents.find(event => event.id === savedState.id);
        if (def) {
            Object.assign(def, savedState);
        }
    }
}