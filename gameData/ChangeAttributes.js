import {
    displayCurrentHealth,
    displayCurrentMysticism,
    displayMaxHealth,
    displayMaxMysticism,
    displayWillpower,
    gameData, player
} from "./data/gameData.js";

export class ChangeAttributes {
    // HEALTH_MODIFIER = 2;
    // MYSTICISM_MODIFIER = 1;
    // WILLPOWER_MODIFIER = 0.5;

    changeAttributes(stat) {
        if (stat === "pollen" || stat === "reputation") {
            return;
        }
        if (stat === "agility") {
            gameData.accuracy = this.changeAccuracy();
            player.setAccuracy(gameData.accuracy);
            gameData.evasion = this.changeEvasion();
            player.setEvasion(gameData.evasion);
        }
        if (stat === "might") {
            if (player.getCurrentHealth() === player.getHealth()) {
                player.setHealth(player.health += this.changeHealth());
                gameData.health = player.getHealth();
                player.setCurrentHealth(player.getHealth());

                console.log(player.HEALTH_MODIFIER);
                console.log(this.changeHealth())
                console.log(player.health)
            } else {
                player.setHealth(player.health += this.changeHealth());
                gameData.health = player.getHealth();
            }
        }
        if (stat === "prayer") {
            if (player.getCurrentMysticism() === player.getMysticism()) {
                player.setMysticism(player.mysticism += this.changeMysticism());
                gameData.mysticism = player.getMysticism();
                player.setCurrentMysticism(player.getMysticism());
            } else {
                player.setMysticism(player.mysticism += this.changeMysticism());
                gameData.mysticism = player.getMysticism();
            }

            player.setWillpower(gameData.willpower += this.changeWillpower());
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

        displayWillpower.textContent = gameData.willpower;
    }
}