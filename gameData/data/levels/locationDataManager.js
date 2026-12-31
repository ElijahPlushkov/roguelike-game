import { locationData as chyceenBorderlands } from './chyceen-borderlands.js';
import { locationData as spiderLair } from './spider-lair.js';
import { locationData as antColony } from './ant-colony.js';
import { locationData as firstKingdomSite } from './first-kingdom-site.js'
import { locationData as castleBrandonExterior } from "./castle-brandon-exterior.js";
import { locationData as castleBrandonKeep } from "./castle-brandon-keep.js";
import { locationData as caravanCamp } from "./caravan-camp.js";
import { gameData } from "../gameData.js";

const locationRegistry = {
    "chyceen-borderlands": chyceenBorderlands,
    "spider-lair": spiderLair,
    "ant-colony": antColony,
    "first-kingdom-site": firstKingdomSite,
    "castle-brandon-exterior": castleBrandonExterior,
    "castle-brandon-keep": castleBrandonKeep,
    "caravan-camp": caravanCamp
};

export function getLocation(id) {
    const location = locationRegistry[id];
    if (!location) {
        console.error(`Location "${id}" not found`);
        return null;
    }
    return location;
}

export function saveCurrentLocationStatus() {
    gameData.currentLocationStatuses = locationRegistry;
}

export function updateCurrentLocationStatus() {
    console.log(locationRegistry);
    for (let [id, location] of Object.entries(gameData.currentLocationStatuses)) {
        locationRegistry[id] = location;
    }
}