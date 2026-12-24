import { blindingFlash, divinaIntervention, modusDomini } from "./prayerEffects.js";

export const prayerData = {
    "id": "prayers",
    "prayers": [
        //utility
        {
            "id": "modus-domini",
            "name": "Modus Domini",
            "requirement": 1, // prayer
            "effect": () => modusDomini(),
            "cost": 1, // mysticism
            "isCombat": false,
            "school": ""
        },
        {
            "id": "divina-intervention",
            "name": "Divine Intervention",
            "requirement": 1, // prayer
            "effect": () => divinaIntervention(),
            "cost": 1, // mysticism
            "isCombat": false,
            "school": ""
        },
        // combat
        {
            "id": "acid-arrow",
            "name": "Acid Arrow",
            "requirement": 1, // prayer
            "effect": {
                "damage": 10,
                "type": "acid"
            },
            "cost": 5, // mysticism
            "isCombat": true,
            "school": ""
        },
        {
            "id": "sound-wave",
            "name": "Sound Wave",
            "requirement": 1, // prayer
            "effect": {
                "damage": 5,
                "type": "sound"
            },
            "cost": 3, // mysticism
            "isCombat": true,
            "school": ""
        },
        {
            "id": "blinding-flash",
            "name": "Blinding Flash",
            "requirement": 7, // prayer
            "effect": blindingFlash,
            "cost": 3, // mysticism
            "isCombat": true,
            "school": ""
        }
    ]
}