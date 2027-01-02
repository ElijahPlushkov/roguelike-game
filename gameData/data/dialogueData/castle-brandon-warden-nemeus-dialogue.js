export const dialogueData = {
    "id": "castle-brandon-warden-nemeus-dialogue",
    "type": "dialogue",
    "requirements": "",
    "rejection": "",
    "start": "greetings",
    "entryPoints": [
        {
            "state": "politeOutcome",
            "stateConditions": {
                "anyOf": [
                    {
                        "dialogueOutcome": "willPay"
                    },
                    {
                        "dialogueOutcome": "howCanIKnow"
                    },
                    {
                        "dialogueOutcome": "freePassage"
                    },
                    {
                        "dialogueOutcome": "payLess"
                    },
                    {
                        "dialogueOutcome": "meetMarshal"
                    },
                    {
                        "dialogueOutcome": "politeOutcome"
                    }
                ]
            }
        },
        {
            "state": "changeMind",
            "stateConditions": {
                "anyOf": [
                    {
                        "dialogueOutcome": "stillNo"
                    }
                ]
            }
        },
        {
            "state": "rudeOutcome",
            "stateConditions": {
                "anyOf": [
                    {
                        "dialogueOutcome": "peasantStutter"
                    },
                    {
                        "dialogueOutcome": "putHeadOnSpear"
                    },
                    {
                        "dialogueOutcome": "joking"
                    },
                    {
                        "dialogueOutcome": "rudeOutcome"
                    }
                ]
            }
        }
    ],
    "greetings": {
        "description": "*A stout fire bug steps forward and slightly blocks your way. He looks a bit clumsy in his black and red uniform which is not yet accustomed. He is holding an oak spear and a shield. You also notice a sharpshooter on the battlements above the gate.*—S-s-sir Knight, p-p-please, state your p-p-opose at Ca-ca-castle Brandon.",
        "options": [
            {
                "label": "Greetings! I am on my way to Chyceen.",
                "key": "wayToChyceen"
            },
            {
                "label": "That's not your business. Open the gate and let me pass.",
                "key": "notYourBusiness",
            },
            {
                "label": "Sorry, can you repeat what you have just said?",
                "key": "repeat",
            },
            {
                "label": "I am here on behalf of the caravan that you denied passage.",
                "key": "caravanPassage",
                "optionConditions": {
                    "quest": {
                        "id": "led-by-the-star",
                        "state": "negotiation-assistance"
                    }
                }
            }
        ]
    },
    // caravan negotiation
    "caravanPassage": {
        "description": "Yes, I d-do remember this s-s-stubborn merchant and his h-hideous centipede. He called us moneygrabbing goons and r-refused to pay. If you w-want to discuss it, please m-meet Marshal Ronek, our d-deeply re-repected leader.",
        "options": [
            {
                "label": "Interesting. I want to meet your Marshal and pay the fine directly to him.",
                "key": "meetMarshal"
            },
            {
                "label": "It seems like you illegally appropriated this castle which actually belongs to the King.",
                "key": "illegalAppropriation",
            },
            {
                "label": "Alright, I just need to pass through.",
                "key": "needToPass",
            }
        ]
    },
    // polite conversation
    "wayToChyceen": {
        "description": "—Then, w-w-welcome to Castle Brandon, the c-c-capital of N-new Chyceen R-re-republic.",
        "options": [
            {
                "label": "New Chyceen Republic?",
                "key": "ncr",
            },
            {
                "label": "Alright, I just need to pass through.",
                "key": "needToPass",
            }
        ]
    },
    "ncr": {
        "description": "—That's right. We are a m-modest or-or-ornanisation estemblished by our d-deeply re-repected leader, Marshal Ronek. Our main p-poopose here is to protect the peoples of these lands.",
        "options": [
            {
                "label": "Interesting. I want to meet your Marshal and pay the fine directly to him.",
                "key": "meetMarshal"
            },
            {
                "label": "It seems like you illegally appropriated this castle which actually belongs to the King.",
                "key": "illegalAppropriation",
            },
            {
                "label": "Alright, I just need to pass through.",
                "key": "needToPass",
            }
        ]
    },
    "meetMarshal": {
        "description": "—Splendid! P-please, proceed to the m-main keep.",
        "options": []
    },
    "illegalAppropriation": {
        "description": "—I-I I'm afraid you'd b-better discuss it with the Marshal. The p-passage costs 100 pollen grains.",
        "options": [
            {
                "label": "I will pay.",
                "key": "willPay",
                "optionConditions": {
                    "characteristic": {
                        "pollen": 100
                    }
                },
                "characteristics": {
                    "pollen": -100
                }
            },
            {
                "label": "I will pay 50 and not a grain more.",
                "key": "payLess",
                "optionConditions": {
                    "characteristic": {
                        "pollen": 50
                    }
                },
                "characteristics": {
                    "pollen": -50
                }
            },
            {
                "label": "I am not going to pay.",
                "key": "notGoingToPay"
            },
            {
                "label": "Can you grant me a free passage? I am a knight.",
                "key": "freePassage"
            }
        ]
    },
    "needToPass": {
        "description": "—The p-passage costs 100 pollen grains.",
        "options": [
            {
                "label": "I will pay.",
                "key": "willPay",
                "optionConditions": {
                    "characteristic": {
                        "pollen": 100
                    }
                },
                "characteristics": {
                    "pollen": -100
                }
            },
            {
                "label": "I will pay 50 and not a grain more.",
                "key": "payLess",
                "optionConditions": {
                    "characteristic": {
                        "pollen": 50
                    }
                },
                "characteristics": {
                    "pollen": -50
                }
            },
            {
                "label": "I am not going to pay.",
                "key": "notGoingToPay"
            },
            {
                "label": "Can you grant me a free passage? I am a knight.",
                "key": "freePassage"
            }
        ]
    },
    "notGoingToPay": {
        "description": "—This g-g-rains will not be wasted. They will be in-invested in devloping this ma-marvelus castle.",
        "options": [
            {
                "label": "Still no.",
                "key": "stillNo"
            },
            {
                "label": "Alright, I will pay.",
                "key": "willPay",
                "optionConditions": {
                    "characteristic": {
                        "pollen": 100
                    }
                },
                "characteristics": {
                    "pollen": -100
                }
            },
            {
                "label": "I will pay 50 and not a grain more.",
                "key": "payLess",
                "optionConditions": {
                    "characteristic": {
                        "pollen": 50
                    }
                },
                "characteristics": {
                    "pollen": -50
                }
            },
            {
                "label": "Can you grant me a free passage? I am a knight.",
                "key": "freePassage"
            },
            {
                "label": "How can I know the castle is marvelous before I even enter? Can I see it before I make my decision?",
                "key": "howCanIKnow",
                "requirements": {
                    "reputation": 8
                }
            }
        ]
    },
    "willPay": {
        "description": "—Th-thank you very m-much, S-sir Knight. Your d-d-nation is greatly ap-apreated. I think the M-marshal will w-want to see you.",
        "options": []
    },
    "howCanIKnow": {
        "description": "*The fire bug seems bewildered. A couple of times he tries to come up with a response, but can't utter a word. Finally, he takes a deep breath.* —I g-guess you may enter, S-sir Knight.",
        "options": []
    },
    "freePassage": {
        "description": "—Marshal Ronek said no ex-ex-expections, but I think a knight is a plausible expection. You may pass. Please don't t-t-tell him.",
        "options": []
    },
    "payLess": {
        "description": "—G-good enough. You may pass.",
        "options": []
    },
    "stillNo": {
        "description": "—Th-then, I won't g-grant you passage.",
        "options": []
    },
    "politeOutcome": {
        "description": "The warden musters himself up. —Sir Knight!",
        "options": []
    },
    // rude and intimidating conversation
    "notYourBusiness": {
        "description": "—Th-th-this is Castle Brandon, the c-c-capital of N-new Chyceen R-re-republic. Everyone is re-re-required to pay f-for the passage and s-s-state the p-poopose of their v-v-visit.",
        "options": [
            {
                "label": "I am a knight and I demand a free passage.",
                "key": "freePassage"
            },
            {
                "label": "I am in haste. I don't have the whole day listening to a peasant stutter.",
                "key": "peasantStutter"
            },
            {
                "label": "Let me pass or I will put your stupid head on my spear.",
                "key": "putHeadOnSpear"
            }
        ]
    },
    "peasantStutter": {
        "description": "*The warden's eyes look down. He seems visibly upset and resentful.*—You m-may p-pass.",
        "options": []
    },
    "putHeadOnSpear": {
        "description": "*The warden starts trembling with fear. He looks at your spear and imagines his head on it. After his fear subsides, he is finally able to speak.*—You m-may p-pass.",
        "options": []
    },
    "rudeOutcome": {
        "description": "The warden doesn't look at you.",
        "options": []
    },
    // mocking conversation
    "repeat": {
        "description": "—S-s-sir Knight, p-p-please, state your p-p-opose at Ca-ca-castle Brandon.",
        "options": [
            {
                "label": "Who's Brandon?",
                "key": "whoBrandon"
            }
        ]
    },
    "whoBrandon": {
        "description": "—It's a castle. Ca-ca-castle Brandon, the c-c-capital of N-new Chyceen R-re-republic.",
        "options": [
            {
                "label": "And you are?",
                "key": "youAre"
            }
        ]
    },
    "youAre": {
        "description": "—M-my name is Nemeus. I-I'm the c-castle's ...",
        "options": [
            {
                "label": "Dummy.",
                "key": "dummy"
            }
        ]
    },
    "dummy": {
        "description": "—Dummy. No! I d-didn't want to s-s-say that! *You hear the sharpshooter laughing.* —I'm the the c-castle's warden, n-n-not a dummy.",
        "options": [
            {
                "label": "Relax! I was joking.",
                "key": "joking"
            }
        ]
    },
    "joking": {
        "description": "—Anyway, You m-may p-pass.",
        "options": []
    },
    // return after refusing to pay
    "changeMind": {
        "description": "S-sir Knight, did y-you change your m-mind?",
        "options": [
            {
                "label": "Still no.",
                "key": "stillNo"
            },
            {
                "label": "Alright, I will pay.",
                "key": "willPay",
                "optionConditions": {
                    "characteristic": {
                        "pollen": 100
                    }
                },
                "characteristics": {
                    "pollen": -100
                }
            },
            {
                "label": "I will pay 50 and not a grain more.",
                "key": "payLess",
                "optionConditions": {
                    "characteristic": {
                        "pollen": 50
                    }
                },
                "characteristics": {
                    "pollen": -50
                }
            },
            {
                "label": "Can you grant me a free passage? I am a knight.",
                "key": "freePassage"
            },
            {
                "label": "How can I know the castle is marvelous before I even enter? Can I see it before I make my decision?",
                "key": "howCanIKnow",
                "requirements": {
                    "reputation": 8
                }
            },
            {
                "label": "Open the gate and let me pass.",
                "key": "notYourBusiness",
            },
            {
                "label": "Sorry, can you repeat what you have just said?",
                "key": "repeat",
            },
            {
                "label": "I am here on behalf of the caravan that you denied passage.",
                "key": "caravanPassage",
                "optionConditions": {
                    "quest": {
                        "id": "led-by-the-star",
                        "state": "negotiation-assistance"
                    }
                }
            }
        ]
    },
}