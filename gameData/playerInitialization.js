import { Player } from "./Player.js";

export function initializePlayer(might, reputation, prayer, agility, luck, pollen, prayers, weapon, armor, shield, rangedWeapon, ammunition) {
    return new Player(might, reputation, prayer, agility, luck, pollen, prayers, weapon, armor, shield, rangedWeapon, ammunition)
}