import { ChangeAttributes } from "./ChangeAttributes.js";
import { armorData } from "./data/armorData.js";
import { weaponData } from "./data/weaponData.js";
import { shieldData } from "./data/shieldData.js";
import { rangedWeaponsData } from "./data/rangedWeaponsData.js";

export class Player {

    BASE_HEALTH = 20;
    BASE_MYSTICISM = 20;
    BASE_WILLPOWER = 1;

    HEALTH_MODIFIER = 1.5;
    MYSTICISM_MODIFIER = 1;
    WILLPOWER_MODIFIER = 0.5;

    health = 0;
    currentHealth = 0;
    mysticism = 0;
    currentMysticism = 0;
    willpower = 0;

    might = 0;
    reputation = 0;
    prayer = 0;
    agility = 0;
    pollen = 0;

    prayers = [];

    accuracy = 0;
    evasion = 0;
    spellChance = 50;

    ammunition = 0;

    constructor(might, reputation, prayer, agility, pollen, prayers, weaponId, armorId, shieldId, rangedWeaponId, ammunition) {
        this.health = this.BASE_HEALTH * this.HEALTH_MODIFIER;
        this.currentHealth = this.health;
        this.mysticism = this.BASE_MYSTICISM * this.MYSTICISM_MODIFIER;
        this.currentMysticism = this.mysticism;
        this.willpower = this.BASE_WILLPOWER * this.WILLPOWER_MODIFIER;

        this.might = might;
        this.reputation = reputation;
        this.prayer = prayer;
        this.agility = agility;
        this.pollen = pollen;

        this.weapon = this.setWeapon(weaponId);
        this.armor = this.setArmor(armorId);
        this.shield = this.setShield(shieldId);
        this.rangedWeapon = this.setRangedWeapon(rangedWeaponId);
        this.ammunition = ammunition;

        this.accuracy = this.agility;
        this.evasion = this.agility;
        this.spellChance = 15;
    }

    setMight(newValue) {
        this.might = newValue;
    }

    setReputation(newValue) {
        this.reputation = newValue;
    }

    setPrayer(newValue) {
        this.prayer = newValue;
    }

    setAgility(newValue) {
        this.agility = newValue;
    }

    setPollen(newValue) {
        this.pollen = newValue;
    }

    setHealth(newValue) {
        this.health = newValue;
    }

    setCurrentHealth(newValue) {
        this.currentHealth = newValue;
    }

    setMysticism(newValue) {
        this.mysticism = newValue;
    }

    setCurrentMysticism(newValue) {
        this.currentMysticism = newValue;
    }

    setWillpower(newValue) {
        this.willpower = newValue;
    }

    setAccuracy(newValue) {
        this.accuracy = newValue;
    }

    setEvasion(newValue) {
        this.evasion = newValue;
    }

    setSpellChance(newValue) {
        this.spellChance = newValue;
    }

    setArmor(armorId) {
        this.armor = armorData.armors.find(armor => armor.id === armorId);
        return this.armor;
    }

    setWeapon(weaponId) {
        this.weapon = weaponData.weapons.find(weapon => weapon.id === weaponId);
        return this.weapon;
    }

    setRangedWeapon(rangedWeaponId) {
        this.rangedWeapon = rangedWeaponsData.rangedWeapons.find(rangedWeapon => rangedWeapon.id === rangedWeaponId) || "none";
        return this.rangedWeapon;
    }

    setShield(shieldId) {
        this.shield = shieldData.shields.find(shield => shield.id === shieldId);
        return this.shield;
    }

    getMight() {
        return this.might;
    }

    getReputation() {
        return this.reputation;
    }

    getPrayer() {
        return this.prayer;
    }

    getAgility() {
        return this.agility;
    }

    getHealth() {
        return this.health;
    }

    getCurrentHealth() {
        return this.currentHealth;
    }

    getMysticism() {
        return this.mysticism;
    }

    getCurrentMysticism() {
        return this.currentMysticism;
    }

    getWillpower() {
        return this.willpower;
    }

    getAccuracy() {
        return this.accuracy;
    }

    getEvasion() {
        return this.evasion;
    }

    getSpellChance() {
        return this.spellChance;
    }

    getPollen() {
        return this.pollen;
    }

    changeAttributes(stat) {
        let attributeChanger = new ChangeAttributes();
        attributeChanger.changeAttributes(stat);
    }
}