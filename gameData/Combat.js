import {
    gameData,
    displayCurrentHealth,
    combatWindow, combatLog, displayPollen, armorRateModifier, agilityModifier, playerCoordinates, dungeonWindow
} from "./data/gameData.js";
import { endEvent, markEventSeen } from "./helperFunctions.js";
import { ChangeStats } from "./ChangeStats.js";
import { handleDeath } from "./deathHandler.js";
import { previousCoordinates } from "./mainHandler.js";
import { mapRender } from "./mapRender.js";
import { AdventureLog } from "./AdventureLog.js";
import { changeTileType } from "./mapHandler.js";
import { npcDialogueWindowDescription, npcDialogueWindowOptions, npcBox, registerNpcDeath } from "./npcHandler.js";
import { eventWindow } from "./eventHandler.js";
import { PrayerBook } from "./PrayerBook.js";

export class Combat {

    initiative = null;
    isCombatOn = false;
    enemy = null;
    player = null;
    enemyId = null;
    isShieldEquipped = false;
    enemyCoordinates = null;
    script = null; // in case enemy's death has certain consequences

    statChanger = new ChangeStats();
    adventureLogHandler = new AdventureLog();
    prayerBookHandler = new PrayerBook();

    actionTypes = document.querySelector(".combat-action-types");
    attackTypes = document.querySelector(".combat-attack-types");
    combatPrayers = document.querySelector(".combat-prayers");
    shield = document.querySelector(".shield");
    ammunitionCounter = document.querySelector(".ammunition-counter");

    constructor(enemy, player, enemyId, enemyCoordinates, enemyType) {
        this.enemy = enemy;
        this.player = player;
        this.enemyId = enemyId;
        this.enemyCoordinates = enemyCoordinates;
        this.enemyType = enemyType
        this.script = enemyId;
    }

    startCombat() {
        gameData.isEventActive = true;
        this.showCombatWindow();
        this.displayPlayerInfo(this.player);
        this.displayEnemyInfo(this.enemy);
        this.initiative = this.defineInitiative(); // bool
        this.isCombatOn = true;

        //TODO this is a temporary solution, later fights and flights will affect npcs' disposition
        if (this.enemyType === "npc") {
            this.toggleCombatButtons(); // engaging in an npc fight doesn't have a negotiate or flee option
            this.prayerBookHandler.displayCombatPrayers();
        } else {
            let fightButton = this.createActionButtons("fight-btn", "Fight.", "fight");
            let negotiateButton = this.createActionButtons("negotiate-btn", "Negotiate.", "negotiate");
            let fleeButton = this.createActionButtons("flee-btn", "Flee.", "flee");
            this.actionTypes.append(fightButton, negotiateButton, fleeButton);
        }
        this.initRounds();
    }

    initRounds() {
        this.actionTypes.addEventListener("click", this.handleActionButtons);
        this.attackTypes.addEventListener("click", this.handleAttackButtons);
        this.combatPrayers.addEventListener("click", this.handleCombatPrayerButtons);
        this.shield.addEventListener("click", this.toggleShield);
    }

    finishCombat() {
        this.isCombatOn = false;
        if (this.enemyType === "npc") {
            this.resolveCombat(this.enemy.difficulty, this.enemy.name);
            endEvent(this.enemyId, true, npcDialogueWindowDescription, npcDialogueWindowOptions, npcBox, "combat", this.script);
            registerNpcDeath(this.enemyId);
        } else {
            this.resolveCombat(this.enemy.difficulty, this.enemy.race);
            endEvent(this.enemyId, true, null, null, combatWindow, "combat", this.script);
        }

        markEventSeen(this.enemyId);
        this.clearCombatState();

        if (this.enemyCoordinates) {
            changeTileType(this.enemyCoordinates.x, this.enemyCoordinates.y, ".");
        }

        document.dispatchEvent(
            new CustomEvent("combatEnded")
        );
    }

    clearCombatState() {
        combatWindow.classList.add("hidden");
        combatLog.innerHTML = "";
        this.enemy = null;
        gameData.isEventActive = false;
        this.removeActionButtons();
        this.actionTypes.removeEventListener("click", this.handleActionButtons);
        this.attackTypes.removeEventListener("click", this.handleAttackButtons);
        this.unequipShield();
        this.shield.removeEventListener("click", this.toggleShield);
        this.combatPrayers.removeEventListener("click", this.handleCombatPrayerButtons);
        this.prayerBookHandler.removeCombatPrayers();
        this.actionTypes.classList.remove("hidden");
        this.attackTypes.classList.add("hidden");
    }

    handleCombatPrayerButtons = (event) => {
        const button = event.target.closest(".combat-prayer-button");
        if (!button) return;

        const prayerDamage = Number(button.dataset.damage);
        const damageType = button.dataset.damageType;
        const prayerEffect = button.dataset.effect || null;

        this.executeAttackRound(prayerDamage, damageType, {"id": button.id, "magic": true, "effect": prayerEffect});
    }

    handleAttackButtons = (event) => {
        const button = event.target.closest(".attack-button");
        if (!button) return;

        const weaponDamage = Number(button.dataset.damage);
        const attackType = button.dataset.attackType;
        this.executeAttackRound(weaponDamage, attackType);
    }

    executeAttackRound(weaponDamage, attackType, magic = null) {
        this.playerAttack(weaponDamage, attackType, magic);

        if (this.enemy.health <= 0) {
            this.displayEnemyCombatMessage("Your enemy perishes.");
            this.finishCombat(this.enemy.id);
            return;
        }

        this.enemyAttack();

        if (this.player.currentHealth <= 0) {
            this.displayPlayerCombatMessage("You perish.");
            handleDeath();
            this.shield.removeEventListener("click", this.toggleShield);
            this.attackTypes.removeEventListener("click", this.handleAttackButtons);
        }
    }

    handleActionButtons = (event) => {
        const button = event.target.closest(".action-button");
        if (!button) return;

        const action = button.dataset.action;

        if (action === "fight") {
            this.toggleCombatButtons();
            this.prayerBookHandler.displayCombatPrayers();
            if (!this.initiative) {
                this.enemyAttack();
                if (this.player.health <= 0) {
                    handleDeath();
                    this.shield.removeEventListener("click", this.toggleShield);
                    this.attackTypes.removeEventListener("click", this.handleAttackButtons);
                }
            }
        }
        if (action === "negotiate") {
            if (this.checkReputation()) {
                this.finishCombat(this.enemyId);
            } else {
                this.displayEnemyCombatMessage("Your words are not heard.");
            }
        }
        if (action === "flee") {
            if (this.hasFled()) {
                this.fleeCombat();
            } else {
                this.displayEnemyCombatMessage("You cannot flee.");
            }
        }
    }

    playerAttack(weaponDamage, attackType, magic = null) {
        if (magic) {
            if (this.prayerBookHandler.hasEnoughMysticismCombatPrayer(magic.id)) {
                if (this.prayerBookHandler.checkSpellChance()) {
                    if (magic.effect) {
                        let prayer = this.prayerBookHandler.findPrayer(magic.id);
                        console.log(prayer);
                        prayer.effect(this.enemy);
                        this.prayerBookHandler.decreasePlayerCurrentMysticismInCombat(magic.id);
                        this.displayPlayerCombatMessage("You invoke a prayer.");
                    } else {
                        let damageDealt = weaponDamage;
                        this.decreaseEnemyHealth(damageDealt);
                        this.prayerBookHandler.decreasePlayerCurrentMysticismInCombat(magic.id);
                        this.displayPlayerCombatMessage("You deal " + damageDealt + " " + attackType + " D.");
                        return;
                    }
                } else {
                    this.prayerBookHandler.decreasePlayerCurrentMysticismInCombat(magic.id);
                    this.displayPlayerCombatMessage("You fail to cast the spell.");
                    return;
                }
            } else {
                this.displayPlayerCombatMessage("Not enough mysticism.");
                return;
            }
        } else {
            if (attackType === "ranged" && this.player.ammunition <= 0) {
                this.displayPlayerCombatMessage("Your ammunition is depleted.");
                return;
            }
            // calculate if an attack was successful
            let hitChance = Math.floor((this.player.agility / (this.enemy.characteristics.agility * 1.5)) * 100 + (this.player.accuracy / 2));
            let dodgeChance = Math.floor((this.enemy.characteristics.agility / this.player.agility)  * 10 + (this.enemy.evasion / 2));

            let hasHit = hitChance - dodgeChance;

            // regular strike
            let roll = Math.floor(Math.random() * 100);
            let chance = Math.max(5, Math.min(95, hasHit));

            // lucky strike
            let luckyRoll = Math.floor(Math.random() * 100);
            let luckyStrikeChance = 2;

            if (roll > chance && luckyRoll > luckyStrikeChance) {
                this.displayPlayerCombatMessage("You miss.");
                if (attackType === "ranged") {
                    this.player.ammunition -= 1;
                    this.ammunitionCounter.textContent = this.player.ammunition;
                }
            } else {
                if (attackType === "ranged") {
                    this.player.ammunition -= 1;
                    this.ammunitionCounter.textContent = this.player.ammunition;
                }
                // calculate damage
                let damageReduction = this.calculateDamageReduction(attackType, "player");
                let damageDealt = (weaponDamage - this.enemy.armor.armorRate) * this.player.might;
                let reduction = Math.floor(damageDealt / 100 * damageReduction);
                damageDealt = damageDealt - reduction;
                if (damageDealt <= 0) {
                    damageDealt = 1;
                }
                this.decreaseEnemyHealth(damageDealt);
                this.displayPlayerCombatMessage("You deal " + damageDealt + "D.");
            }
        }
    }

    calculateDamageReduction(attackType, attacker) {
        const reductionPercentage = {
            unarmored: { chop: 0, thrust: 0, slash: 0, ranged: 0 },
            clothes: { chop: 5, thrust: 10, slash: 15, ranged: 5 },
            light: { chop: 25, thrust: 30, slash: 35, ranged: 25 },
            medium: { chop: 35, thrust: 45, slash: 55, ranged: 40 },
            heavy: { chop: 50, thrust: 55, slash: 85, ranged: 70 }
        };

        if (attacker === "player") {
            let enemyArmorType = this.enemy.armor.type;

            const armorData = reductionPercentage[enemyArmorType];
            if (armorData && attackType in armorData) {
                return armorData[attackType];
            }
        } else {
            let playerArmorType = this.player.armor.type;

            const armorData = reductionPercentage[playerArmorType];
            if (armorData && attackType in armorData) {
                return armorData[attackType];
            }
        }
    }

    enemyAttack() {
        let attackTypes;
        let attackType;
        let weaponDamage;

        // calculate if an attack was successful
        let hitChance = Math.floor((this.enemy.characteristics.agility / (this.player.agility * 1.5)) * 100 + (this.enemy.accuracy / 2));
        let dodgeChance = Math.floor((this.player.agility / this.enemy.characteristics.agility)  * 10 + (this.player.evasion / 2));

        let hasHit = hitChance - dodgeChance;

        // regular strike
        let roll = Math.floor(Math.random() * 100);
        let chance = Math.max(5, Math.min(95, hasHit));

        // lucky strike
        let luckyRoll = Math.floor(Math.random() * 100);
        let luckyStrikeChance = 2;

        if (roll > chance && luckyRoll > luckyStrikeChance) {
            this.displayEnemyCombatMessage("Enemy misses");
        } else {
            // define attack type ranged / melee
            // calculate damage
            if (this.enemy.weapon.attackTypes.ranged < 0) {
                attackType = "ranged";
            } else {
                attackTypes = Object.keys(this.enemy.weapon.attackTypes);
                attackType = attackTypes[Math.floor(Math.random() * attackTypes.length)];
            }
            weaponDamage = this.enemy.weapon.attackTypes[attackType];

            let damageReduction = this.calculateDamageReduction(attackType, "enemy");
            let damageDealt = (weaponDamage - this.player.armor.armorRate) * this.enemy.characteristics.might;
            let reduction = Math.floor(damageDealt / 100 * damageReduction);
            damageDealt = damageDealt - reduction;
            if (damageDealt <= 0) {
                damageDealt = 1;
            }
            this.decreasePlayerHealth(damageDealt);
            this.displayEnemyCombatMessage("Enemy deals " + damageDealt + "D");
        }
    }

    showCombatWindow() {
        combatWindow.classList.remove("hidden");
    }

    displayPlayerInfo(player) {
        // let playerWeapon = document.querySelector(".combat-weapon");
        // playerWeapon.textContent = player.weapon.name;

        let chopDamage = document.querySelector(".weapon-chop-damage");
        chopDamage.textContent = player.weapon.attackTypes.chop;

        let chopBtn = document.querySelector(".chop-btn");
        chopBtn.dataset.damage = player.weapon.attackTypes.chop;

        let slashDamage = document.querySelector(".weapon-slash-damage");
        slashDamage.textContent = player.weapon.attackTypes.slash;

        let slashBtn = document.querySelector(".slash-btn");
        slashBtn.dataset.damage = player.weapon.attackTypes.slash;

        let thrustDamage = document.querySelector(".weapon-thrust-damage");
        thrustDamage.textContent = player.weapon.attackTypes.thrust;

        let thrustBtn = document.querySelector(".thrust-btn");
        thrustBtn.dataset.damage = player.weapon.attackTypes.thrust;

        let rangedBtn = document.querySelector(".ranged-btn");

        if (player.rangedWeapon === "none") {
            rangedBtn.className = "hidden";
        } else {
            let rangedDamage = document.querySelector(".weapon-ranged-damage");
            rangedDamage.textContent = player.rangedWeapon.damage;
            rangedBtn.dataset.damage = player.rangedWeapon.damage;

            this.ammunitionCounter.textContent = player.ammunition;
        }
    }

    displayEnemyInfo(enemy) {
        let enemyDescription = document.querySelector(".enemy-description");
        enemyDescription.textContent = enemy.description;

        let enemyRace = document.querySelector(".enemy-race");
        enemyRace.textContent = enemy.race;

        let enemyDifficulty = document.querySelector(".enemy-difficulty");
        enemyDifficulty.textContent = enemy.difficulty;

        let enemyMaxHealth = document.querySelector(".enemy-max-health");
        enemyMaxHealth.textContent = enemy.health;

        let enemyCurrentHealth = document.querySelector(".enemy-current-health");
        enemyCurrentHealth.textContent = enemy.health;

        let enemyMaxMysticism = document.querySelector(".enemy-max-mysticism");
        enemyMaxMysticism.textContent = enemy.mysticism;

        let enemyCurrentMysticism = document.querySelector(".enemy-current-mysticism");
        enemyCurrentMysticism.textContent = enemy.mysticism;

        let enemyClass = document.querySelector(".enemy-class");
        enemyClass.textContent = enemy.enemyClass;

        let enemyWeapon = document.querySelector(".enemy-weapon");
        enemyWeapon.textContent = enemy.weapon.name;
    }

    defineInitiative() {
        return Math.floor(Math.random() * 2);
    }

    decreaseEnemyHealth(damageDealt) {
        this.enemy.health = this.enemy.health - damageDealt;
        let enemyCurrentHealth = document.querySelector(".enemy-current-health");
        enemyCurrentHealth.textContent = this.enemy.health;
    }

    decreasePlayerHealth(damageDealt) {
        this.player.setCurrentHealth(this.player.getCurrentHealth() - damageDealt);
        gameData.currentHealth = this.player.currentHealth;
        displayCurrentHealth.textContent = this.player.currentHealth;
    }

    applyPrayerEffect(prayerId) {

    }

    displayPlayerCombatMessage(message) {
        let newMessage = document.createElement("p");
        newMessage.textContent = message;
        newMessage.classList.add("combat-player-message");
        combatLog.append(newMessage);
        combatLog.scrollTop = combatLog.scrollHeight;
    }

    displayEnemyCombatMessage(message) {
        let newMessage = document.createElement("p");
        newMessage.textContent = message;
        newMessage.classList.add("combat-enemy-message");
        combatLog.append(newMessage);
        combatLog.scrollTop = combatLog.scrollHeight;
    }

    resolveCombat(enemyDifficulty, race) {
        let increase;
        let pollenChange;

        const characteristics = Object.keys(gameData.playerCharacteristics);
        const charKey = characteristics[Math.floor(Math.random() * characteristics.length)];

        if (enemyDifficulty === "flimsy") {
            increase = 1;
            pollenChange = Math.floor(Math.random() * 7) + 1;
        } else if (enemyDifficulty === "weak") {
            increase = 1;
            pollenChange = Math.floor(Math.random() * 10) + 1;
        } else if (enemyDifficulty === "average") {
            increase = 2;
            pollenChange = Math.floor(Math.random() * (20 - 10 + 1)) + 10;
        } else if (enemyDifficulty === "tough") {
            increase = 3;
            pollenChange = Math.floor(Math.random() * (40 - 20 + 1)) + 20;
        } else if (enemyDifficulty === "master") {
            increase = 4;
            pollenChange = Math.floor(Math.random() * (60 - 40 + 1)) + 40;
        } else if (enemyDifficulty === "boss") {
            increase = 5;
            pollenChange = Math.floor(Math.random() * (80 - 60 + 1)) + 60;
        }

        this.statChanger.changeStats({[charKey]: increase });
        this.statChanger.changeStats({"pollen": pollenChange});
        this.adventureLogHandler.appendCombatResolutionMessage(charKey, increase, pollenChange, race);
    }

    createActionButtons(className, text, actionType) {
        const btn = document.createElement('button');
        btn.className = `combat-button action-button ${className}`;
        btn.textContent = text;
        btn.dataset.action = actionType;
        return btn;
    }

    removeActionButtons() {
        this.actionTypes.innerHTML = "";
    }

    fleeCombat() {
        this.isCombatOn = false;

        playerCoordinates.x = previousCoordinates.x;
        playerCoordinates.y = previousCoordinates.y;

        gameData.playerCoordinates.x = previousCoordinates.x;
        gameData.playerCoordinates.y = previousCoordinates.y;

        this.statChanger.changeStats({["pollen"]: -10}, {["reputation"]: -1});
        this.adventureLogHandler.appendFleeMessage("You flee from your enemy.");
        this.clearCombatState();
        // closes dungeon and event windows after fleeing combat
        dungeonWindow.classList.add("hidden");
        eventWindow.classList.add("hidden");
        mapRender();
    }

    hasFled() {
        if (this.enemy.difficulty === 'boss' || this.enemy.difficulty === 'legendary') {
            return false;
        }
        return this.player.agility - this.enemy.characteristics.agility >= 3;
    }

    checkReputation() {
        return this.player.reputation - this.enemy.characteristics.reputation >= 2;
    }

    toggleCombatButtons() {
        this.actionTypes.classList.add("hidden");
        this.attackTypes.classList.remove("hidden");
    }

    toggleShield = (event) => {
        const button = event.target.closest(".shield");
        if (!button) return;

        this.shield.classList.toggle("shield-active");
        if (this.shield.classList.contains("shield-active")) {
            this.equipShield();
        } else {
            this.unequipShield();
        }
    }

    equipShield() {
        this.player.armor.armorRate = this.player.armor.armorRate + this.player.shield.armorRate;
        this.player.agility = this.player.agility - this.player.shield.armorRate;
        this.isShieldEquipped = true;

        armorRateModifier.classList.add("positiveBuff");
        armorRateModifier.textContent = `(+${this.player.shield.armorRate})`;

        agilityModifier.classList.add("negativeBuff");
        agilityModifier.textContent = `(-${this.player.shield.armorRate})`;
    }

    unequipShield() {
        this.player.armor.armorRate = this.player.armor.armorRate - this.player.shield.armorRate;
        this.player.agility = this.player.agility + this.player.shield.armorRate / 2;
        this.isShieldEquipped = false;

        armorRateModifier.textContent = "";

        agilityModifier.textContent = "";
        this.shield.classList.remove("shield-active");
    }
}

