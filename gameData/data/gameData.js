import { mapRender } from "../mapRender.js";
import { getLocation } from './levels/locationDataManager.js';
import { StationaryEnemy } from "../StationaryEnemy.js";
import { initializePlayer } from "../playerInitialization.js";

export const gameData = {
    playerCoordinates: {x: 0, y: 1},

    currentLocationStatuses: {},
    currentActivatorStatuses: [],
    currentTeleportStatuses: [],
    currentTrapStatuses: [],
    currentDoorStatuses: [],
    currentNpcStatuses: [],
    currentSpecialEventStatuses: [],
    currentFactionStatuses: [],

    currentLocation: "",

    playerCharacteristics: {
        reputation: 8,
        might: 8,
        prayer: 8,
        agility: 8,
        luck: 8
    },

    pollen: 100,

    prayers: ["modus-domini", "divina-intervention", "acid-arrow", "sound-wave"],

    health: 100,
    currentHealth: 100,
    mysticism: 100,
    currentMysticism: 100,
    willpower: 100,
    statusEffects: 'none',

    weapon: 'oak-spear',
    armor: 'walnut-cuirass',
    shield: 'birch-shield',
    rangedWeapon: 'pine-needle-dart',
    ammunition: 7,

    accuracy: 1,
    evasion: 1,
    spellChance: 50,

    npcs: [],
    quests: [],
    locations: [],
    eventOutcomes: [],
    specialEventOutcomes: [],
    dialogueOutcomes: [],
    combatOutcomes: [],
    doorOutcomes: [],
    trapOutcomes: [],
    seenEvents: [],
    activatorStatuses: [],

    isEventActive: false
};

export let player = initializePlayer(gameData.playerCharacteristics.might,
    gameData.playerCharacteristics.reputation,
    gameData.playerCharacteristics.prayer,
    gameData.playerCharacteristics.agility,
    gameData.playerCharacteristics.luck,
    gameData.pollen,
    gameData.prayers,
    gameData.weapon,
    gameData.armor,
    gameData.shield,
    gameData.rangedWeapon,
    gameData.ammunition);

const displayMaxHealth = document.querySelector(".max-health");
displayMaxHealth.textContent = player.getHealth();

const displayCurrentHealth = document.querySelector(".current-health");
displayCurrentHealth.textContent = player.getCurrentHealth();

const displayMaxMysticism = document.querySelector(".max-mysticism");
displayMaxMysticism.textContent = player.getMysticism();

const displayCurrentMysticism = document.querySelector(".current-mysticism");
displayCurrentMysticism.textContent = player.getCurrentMysticism();

const displayMight = document.querySelector(".might-stat-value");
displayMight.textContent = gameData.playerCharacteristics.might;

const displayReputation = document.querySelector(".reputation-stat-value");
displayReputation.textContent = gameData.playerCharacteristics.reputation;

const displayPrayer = document.querySelector(".prayer-stat-value");
displayPrayer.textContent = gameData.playerCharacteristics.prayer;

const displayAgility = document.querySelector(".agility-stat-value");
displayAgility.textContent = gameData.playerCharacteristics.agility;

const displayLuck = document.querySelector(".luck-stat-value");
displayLuck.textContent = gameData.playerCharacteristics.luck;

const displayPollen = document.querySelector(".pollen-stat-value");
displayPollen.textContent = gameData.pollen;

const displayArmorRate = document.querySelector(".armor-rate");
if (player.armor) {
    displayArmorRate.textContent = player.armor.armorRate;
} else {
    displayArmorRate.textContent = "0";
}

const displayWeapon = document.querySelector(".combat-weapon");
displayWeapon.textContent = player.weapon.name;

const armorRateModifier = document.querySelector(".armor-rate-modifier");

const armorType = document.querySelector(".armor-rate-type");

const agilityModifier = document.querySelector(".agility-modifier");

const journalWindow = document.querySelector(".journal-box");

const journalClose = document.querySelector(".journal-close");

const combatWindow = document.querySelector(".combat-box");
const combatLog = document.querySelector(".combat-log");

const dungeonWindow = document.querySelector(".dungeon-box");

const specialMessageWindow = document.querySelector(".special-message-box");
const specialMessageDescription = document.querySelector(".special-message-description");
const specialMessageOptions = document.querySelector(".special-message-options");

export { displayMaxHealth, displayCurrentHealth, displayMaxMysticism, displayCurrentMysticism,
    displayReputation, displayMight, displayPrayer, displayAgility, displayLuck, displayPollen, displayArmorRate, armorRateModifier,
    armorType,
    agilityModifier,
    journalWindow, journalClose, combatWindow, combatLog, dungeonWindow,
    specialMessageWindow, specialMessageDescription, specialMessageOptions };

let levelData = {};

let levelId = "";

let locationName = document.querySelector(".location-name");

let map = [];

let sections = [];

let playerCoordinates = {x: 0, y: 0};

let stationaryEnemies = [];

export function parseLevelData(id, spawnPosition) {

    let level = getLocation(id);

    levelData = level;
    levelId = level.id;
    map = level.tilemap;
    sections = level.sections || [];
    playerCoordinates = spawnPosition || level.player;
    gameData.playerCoordinates.x = playerCoordinates.x;
    gameData.playerCoordinates.y = playerCoordinates.y;

    mapRender(map, playerCoordinates);

    stationaryEnemies = createStationaryEnemies() || [];

    gameData.currentLocation = levelId;
    locationName.textContent = level.name;
}

export { levelData, levelId, map, sections, playerCoordinates, stationaryEnemies };

function createStationaryEnemies() {
    const stationaryEnemies = levelData.tileData.enemies.filter(enemy => enemy.enemyType === "stationary");
    return stationaryEnemies.map(enemy => new StationaryEnemy(enemy.id,{x: enemy.x, y: enemy.y}));
}