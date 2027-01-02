import { npcData as heildinWiseSpider } from './heildin-wise-spider.js';
import { npcData as antColAgimSa } from './ant-col-agim-sa.js';
import { npcData as jaemahRosebornLadybug } from './jaemah-roseborn-ladybug.js';
import { npcData as ahRuhnAntShaman } from "./ah-ruhn-ant-shaman.js";
import { npcData as antColAsaLa } from "./ant-col-asa-la.js";
import { npcData as agraWarchief} from "./agra-warchief.js";
import { npcData as muaRanuAntQueen } from "./mua-ranu-ant-queen.js";
import { npcData as antColonyTrader } from "./ant-colony-trader.js";
import { npcData as cindelGuattaFirstKingdomSiteHunter } from "./cindel-guatta-first-kingdom-site-hunter.js";
import { npcData as caravanCampLaroStar } from "./caravan-camp-laro-star.js";
import { npcData as castleBrandonSharpshooterApterus} from "./castle-brandon-sharpshooter-apterus.js";
import { npcData as castleBrandonWrightPyrhus } from "./castle-brandon-wright-pyrhus.js";
import { npcData as castleBrandonPriestCoris } from "./castle-brandon-priest-coris.js";
import { npcData as castleBrandonWardenNemeus } from "./castle-brandon-warden-nemeus.js";

export const npcRegistry = {
    "heildin-wise-spider": heildinWiseSpider,
    "ant-col-agim-sa": antColAgimSa,
    "jaemah-roseborn-ladybug": jaemahRosebornLadybug,
    "ah-ruhn-ant-shaman": ahRuhnAntShaman,
    "ant-col-asa-la": antColAsaLa,
    "agra-warchief": agraWarchief,
    "mua-ranu-ant-queen": muaRanuAntQueen,
    "ant-colony-trader": antColonyTrader,
    "cindel-guatta-first-kingdom-site-hunter": cindelGuattaFirstKingdomSiteHunter,
    "caravan-camp-laro-star": caravanCampLaroStar,
    "castle-brandon-sharpshooter-apterus": castleBrandonSharpshooterApterus,
    "castle-brandon-wright-pyrhus": castleBrandonWrightPyrhus,
    "castle-brandon-priest-coris": castleBrandonPriestCoris,
    "castle-brandon-warden-nemeus": castleBrandonWardenNemeus
}
export function getNpc(id) {
    const npc = npcRegistry[id];
    if (!npc) {
        console.error(`Event "${id}" not found`);
        return null;
    }
    return npc;
}