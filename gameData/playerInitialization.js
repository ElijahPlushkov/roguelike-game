import {Player} from "./Player.js";

export function initializePlayer(might, reputation, prayer, agility, pollen, prayers, weapon, armor, shield, rangedWeapon, ammunition) {
    return new Player(might, reputation, prayer, agility, pollen, prayers, weapon, armor, shield, rangedWeapon, ammunition)
}