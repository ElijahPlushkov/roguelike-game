import { getNpc } from "./data/npcData/npcDataManager.js";
import { factionData } from "./data/factionData.js";
import { AdventureLog } from "./AdventureLog.js";

const adventureLogHandler = new AdventureLog();

export function decreaseFactionReputation(npcId) {
    let npc = getNpc(npcId);
    let npcFactionId = npc.faction;
    let npcFaction = factionData.factions.find(faction => faction.id === npcFactionId);
    if (npcFaction) {
        npcFaction.factionReputation = 0;
        adventureLogHandler.appendEventMessage("The members of " + npcFaction.name + " now despise you.");
    } else {
        return;
    }
}

export function checkFactionReputation(npcFaction) {
    let faction = factionData.factions.find(faction => faction.id === npcFaction);
    return faction ? faction.factionReputation < 10 : false;
}