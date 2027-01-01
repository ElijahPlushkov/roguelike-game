import {
    displayCurrentHealth, displayCurrentMysticism,
    displayMaxHealth,
    displayMaxMysticism,
    displayPollen,
    gameData,
    player
} from "./data/gameData.js";

export class ChangeStats {

    changeStats(reward) {
        for (const [key, value] of Object.entries(reward)) {
            this.updatePlayerObjectStats(key, value);
            this.changeAttributes(key);
        }
    }

    updateDomStats(key) {
        if (key === "pollen") {
            displayPollen.textContent = player.getPollen();
        } else {
            const displayCharacteristic = document.querySelector(`.${key}-stat-value`);
            if (displayCharacteristic) {
                displayCharacteristic.textContent = gameData.playerCharacteristics[key];
            } else {
                console.warn(`Missing DOM element for: .${key}-characteristic-count`);
            }
        }
    }

    updatePlayerObjectStats(key, value) {
        if (key === "pollen") {
            player.setPollen(player.getPollen() + value);
            gameData.pollen = player.getPollen();
        } else if (key === "might") {
            player.setMight(player.getMight() + value);
            gameData.playerCharacteristics.might = player.getMight();
        } else if (key === "reputation") {
            player.setReputation(player.getReputation() + value);
            gameData.playerCharacteristics.reputation = player.getReputation();
        } else if (key === "prayer") {
            player.setPrayer(player.getPrayer() + value);
            gameData.playerCharacteristics.prayer = player.getPrayer();
        } else if (key === "agility") {
            player.setAgility(player.getAgility() + value);
            gameData.playerCharacteristics.agility = player.getAgility();
        } else if (key === "luck") {
            player.setLuck(player.getLuck() + value);
            gameData.playerCharacteristics.luck = player.getLuck();
        }

        this.updateDomStats(key);
    }

    isStatEnough(characteristic) {
        for (const [key, value] of Object.entries(characteristic)) {
            if (key === "pollen") {
                return player.getPollen() >= value;
            } else if (key === "might") {
                return player.getMight() >= value;
            } else if (key === "reputation") {
                return player.getReputation() >= value;
            } else if (key === "prayer") {
                return player.getPrayer() >= value;
            } else if (key === "agility") {
                return player.getAgility() >= value;
            } else if (key === "luck") {
                return player.getLuck() >= value;
            }
        }
    }

    changeAttributes(key) {
        if (key === "pollen" || key === "reputation" || key === "luck") {
            return;
        }
        if (key === "agility") {
            gameData.accuracy = this.changeAccuracy();
            player.setAccuracy(gameData.accuracy);
            gameData.evasion = this.changeEvasion();
            player.setEvasion(gameData.evasion);
        }
        if (key === "might") {
            if (player.getCurrentHealth() === player.getHealth()) {
                player.setHealth(player.health + this.changeHealth());
                gameData.health = player.getHealth();
                player.setCurrentHealth(player.getHealth());
            } else {
                player.setHealth(player.health + this.changeHealth());
                gameData.health = player.getHealth();
            }
        }
        if (key === "prayer") {
            if (player.getCurrentMysticism() === player.getMysticism()) {
                player.setMysticism(player.mysticism + this.changeMysticism());
                gameData.mysticism = player.getMysticism();
                player.setCurrentMysticism(player.getMysticism());
            } else {
                player.setMysticism(player.mysticism + this.changeMysticism());
                gameData.mysticism = player.getMysticism();
            }

            player.setWillpower(gameData.willpower + this.changeWillpower());
            gameData.willpower = player.getWillpower();

            player.setSpellChance(this.changeSpellChance());
            gameData.spellChance = player.getSpellChance();
        }
        this.updateDomAttributes();
    }

    changeHealth() {
        let might = player.getMight();
        return might + Math.floor(might * player.HEALTH_MODIFIER);
    }

    changeMysticism() {
        let prayer = player.getPrayer();
        return prayer + Math.floor(prayer * player.MYSTICISM_MODIFIER);
    }

    changeWillpower() {
        let prayer = player.getPrayer();
        return prayer + Math.floor(prayer * player.WILLPOWER_MODIFIER);
    }

    changeAccuracy() {
        return player.agility;
    }

    changeEvasion() {
        return player.agility;
    }

    changeSpellChance() {
        return player.getPrayer();
    }

    updateDomAttributes() {
        displayMaxHealth.textContent = player.getHealth();
        displayCurrentHealth.textContent = player.getCurrentHealth();

        displayMaxMysticism.textContent = player.getMysticism();
        displayCurrentMysticism.textContent = player.getCurrentMysticism();
    }
}