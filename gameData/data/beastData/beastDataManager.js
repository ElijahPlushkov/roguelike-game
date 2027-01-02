import { beastData as caravanCampPackCentipede } from "./caravan-camp-pack-centipede.js";

const beastRegistry = {
    "caravan-camp-pack-centipede": caravanCampPackCentipede
}

export function getBeast(id) {
    const beast = beastRegistry[id];
    if (!beast) {
        console.error(`Beast "${id}" not found`);
        return null;
    }
    return beast;
}