export const dialogueData = {
    "id": "caravan-camp-laro-star-dialogue",
    "type": "dialogue",
    "rejection": "",
    "script": "caravanCampLaroStarMerchantOutcomes",
    "start": "greetings",
    "entryPoints": [
        {
            "state": "negotiationOutcome",
            "stateConditions": {
                "anyOf": [
                    {
                        "id": "led-by-the-star",
                        "state": "negotiation-success"
                    },
                    {
                        "id": "led-by-the-star",
                        "state": "negotiation-failure"
                    },
                    {
                        "dialogueOutcome": "helpMerchant"
                    },
                    {
                        "dialogueOutcome": "notYet"
                    }
                ]
            }
        }
    ],
    "greetings": {
        "description": "—Greetings, Sir Knight! My name is Laro Star. I am a merchant from the Nalcarian Isles. It's so nice to see someone not from this unwelcome lands. Please, how does the day treat you? *You can discern a slight accent in the merchant's speech.*",
        "options": [
            {
                "label": "Greetings to you, Laro. My day is just fine.",
                "key": "fineDay"
            },
            {
                "label": "Well, the days have been rather unpleasant.",
                "key": "unpleasantDay"
            },
            {
                "label": "I'd rather not talk about it.",
                "key": "notTalk"
            }
        ]
    },
    "fineDay": {
        "description": "—I am jubilant to hear that at least someone finds fortune in this gods-forgotten country. Sir Knight, perhaps you could assist me with some matter?",
        "options": [
            {
                "label": "I'd be glad to help.",
                "key": "gladToHelp"
            },
            {
                "label": "I'm afraid I have more pressing business.",
                "key": "refuse"
            },
            {
                "label": "Desperate merchant? How interesting. What do you have in your chest?",
                "key": "desperateMerchant"
            }
        ]
    },
    "unpleasantDay": {
        "description": "—Cannot agree with you more. Sir Knight, perhaps you could assist me with some matter?",
        "options": [
            {
                "label": "I'd be glad to help.",
                "key": "gladToHelp"
            },
            {
                "label": "I'm afraid I have more pressing business.",
                "key": "refuse"
            },
            {
                "label": "Desperate merchant? How interesting.",
                "key": "desperateMerchant"
            }
        ]
    },
    "notTalk": {
        "description": "—I apologize for asking. Sir Knight, perhaps you could assist me with some matter?",
        "options": [
            {
                "label": "I'd be glad to help.",
                "key": "gladToHelp"
            },
            {
                "label": "I'm afraid I have more pressing business.",
                "key": "refuse"
            }
        ]
    },
    "gladToHelp": {
        "description": "—Hainekio, be praised! There is a castle nearby that it built over a river. I assume it is the only passage on the road to Chyceen. However, a group of despicable desperadoes has recently occupied it. They demand a tribute which I rather hastily refused to pay. Would you be so kind as to use your authority to negotiate free passage for me?",
        "options": [
            {
                "label": "Yes, I will see what I can do.",
                "key": "helpMerchant",
                "quest": {
                    "id": "led-by-the-star",
                    "state": "negotiation-assistance"
                }
            },
            {
                "label": "I'm afraid I have more pressing business.",
                "key": "refuse"
            }
        ]
    },
    "refuse": {
        "description": "—Sir Knight, I understand that your holy quest is important, but please hear my plead. I have come here all the way from the Nalcarian Isles, but last cycle I was forced to hibernate just a few days from Chyceen. After my awakening I feel rather weak because the sleep was disturbing and if I don't get to Chyceen soon I might perish.",
        "options": [
            {
                "label": "Yes, I will see what I can do.",
                "key": "helpMerchant",
                "quest": {
                    "id": "led-by-the-star",
                    "state": "negotiation-assistance"
                }
            },
            {
                "label": "I believe you can manage it on your own.",
                "key": "manageOnYourOwn"
            }
        ]
    },
    "manageOnYourOwn": {
        "description": "—I understand. Thank you for hearing me out.",
        "options": []
    },
    "helpMerchant": {
        "description": "—I am grateful to you, Sir Knight. I will be awaiting you at my camp right here.",
        "options": []
    },
    // after visiting castle brandon
    "negotiationOutcome": {
        "description": "—Sir Knight, did you manage to negotiate with those thugs?",
        "options": [
            {
                "label": "Yes, they granted you safe and free passage.",
                "key": "negotiationOutcomeSuccess",
                "optionConditions": {
                    "quest": {
                        "id": "led-by-the-star",
                        "state": "negotiation-success"
                    }
                },
                "quest": {
                    "id": "led-by-the-star",
                    "state": "straightforward"
                }
            },
            {
                "label": "Unfortunately, they refused.",
                "key": "negotiationOutcomeFailure",
                "optionConditions": {
                    "quest": {
                        "id": "led-by-the-star",
                        "state": "negotiation-failure"
                    }
                }
            },
            {
                "label": "Not yet.",
                "key": "notYet"
            }
        ]
    },
    "notYet": {
        "description": "—I rely on you.",
        "options": []
    },
    "negotiationOutcomeSuccess": {
        "description": "—Sir Knight, I am grateful to your invaluable assistance. I believe in your journeys you rely on your faith and diplomacy, so let me give you a blessing of Heinekio, the god of merchants. With this, let us part. I will tell my fellow merchants of your capabilities. When you reach Chyceen, visit the office of Northern Star Trading Company. Farewell.",
        "options": []
    },
    // making a detour
    "negotiationOutcomeFailure": {
        "description": "—I am grateful to you, Sir Knight. At least you tried. Let me think. *Laro watches the lake for a while.* —I may regret it, but we must make a detour. There is a shallow place in a river in the south of Castle Brandon. Let's meet there.",
        "options": [
            {
                "label": "Let's move out.",
                "key": "moveOut",
                "quest": {
                    "id": "led-by-the-star",
                    "state": "make-detour"
                }
            },
            {
                "label": "I have performed my part of the deal. Now you are on your own.",
                "key": "onYourOwn"
            }
        ]
    },
    "moveOut": {
        "description": "—Remember: south east of here, south of castle Brandon.",
        "options": []
    },
    "onYourOwn": {
        "description": "*Laro leaves without saying a word*",
        "options": []
    },
    // detour outcome
}