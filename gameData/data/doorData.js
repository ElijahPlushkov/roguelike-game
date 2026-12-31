export const doorData = {
    "id": "doors",
    "doors": [
        // spider liar
        {
            "id": "spider-lair-door-1",
            "type": "door",
            "tileType": "door",
            "isLocked": "",
            "rejection": "",
            "description": "You see a decayed door with some wooden planks missing. A clammy wind is seeping out through the gaps. Water is dripping down from moss-covered bricks above you. You feel chilly."
        },

        {
            "id": "spider-lair-door-2",
            "type": "door",
            "tileType": "door",
            "isLocked": "",
            "rejection": "",
            "description": "You open the door to a large webby room."
        },
        {
            "id": "spider-lair-door-3",
            "type": "door",
            "tileType": "door",
            "isLocked": 3,
            "rejection": "",
            "description": "A sturdy oak door looks battered from unfruitful attempts at bashing it."
        },
        // ant colony
        {
            "id": "ant-col-door-1",
            "type": "door",
            "tileType": "door",
            "isLocked": 2,
            "rejection": "",
            "description": "An old wooden door seems like it was restored and fortified not long ago."
        },
        {
            "id": "ant-col-door-2-abandoned-halls",
            "type": "door",
            "tileType": "door",
            "isLocked": 10,
            "rejection": "",
            "description": "You see a study door made of stone.",
            "script": "reveal-abandoned-hall"
        },
        {
            "id": "ant-col-door-3",
            "type": "door",
            "tileType": "door",
            "isLocked": 10,
            "rejection": "",
            "description": "In front of you there is a door that looks ancient and forgotten. You recognize some formic inscriptions."
        },
        {
            "id": "ant-col-door-4",
            "type": "door",
            "tileType": "door",
            "isLocked": 10,
            "rejection": "",
            "description": "This door resembles the previous one. However, this time you can read the inscriptions: 'Queen's Chamber.'"
        },
        {
            "id": "ant-col-door-5",
            "type": "door",
            "tileType": "door",
            "isLocked": 10,
            "rejection": "",
            "description": "You see a sturdy door made of stone. The inscription says: 'Armory.'"
        },
        {
            "id": "ant-col-door-6",
            "type": "door",
            "tileType": "door",
            "isLocked": "",
            "rejection": "",
            "description": "You open the door to the nursery chamber. You see a diseased ant attacking a young nurse."
        },
        {
            "id": "ant-col-door-7",
            "type": "door",
            "tileType": "door",
            "requirements": {
                "anyOf": [
                    {
                        "id": "agra-warchief",
                        "isAlive": false
                    },
                    {
                        "id": "ants-and-queens",
                        "state": "warchiefDealtWith"
                    }
                ]
            },
            "isLocked": "",
            "rejection": "Ag'Ra doesn't let you in.",
            "description": "You open the door to the Queen's chamber. It's dark and quiet."
        },
        {
            "id": "ant-col-door-8",
            "type": "door",
            "tileType": "door",
            "requirements": {
                "anyOf": [
                    {
                        "id": "strike-back",
                        "state": "start"
                    },
                    {
                        "id": "ant-col-agim-sa",
                        "isAlive": false
                    }
                ]
            },
            "isLocked": "",
            "rejection": "You cannot bash or unlock this door.",
            "description": "You open the door to an ant colony. It's poorly lit and looks miserable."
        },
        // first kingdom fort
        {
            "id": "first-kingdom-site-door-1",
            "type": "door",
            "tileType": "door",
            "requirements": {
                "anyOf": [
                    {
                        "id": "first-kingdom-site-door-activator",
                        "activatorStatus": true
                    }
                ]
            },
            "isLocked": "",
            "rejection": "You cannot bash or unlock this door.",
            "description": "You hear water flowing behind the door."
        },
        {
            "id": "first-kingdom-site-door-2",
            "type": "door",
            "tileType": "door",
            "isLocked": 6,
            "rejection": "An ancient door is sealed.",
            "description": "You sense a strong smell of stagnant water and a faint odor of roses."
        },
        {
            "id": "first-kingdom-site-door-3",
            "type": "door",
            "tileType": "door",
            "isLocked": 7,
            "rejection": "An ancient door is sealed.",
            "description": "The stone door is covered with moisture and decayed plants."
        },
        {
            "id": "first-kingdom-site-door-4",
            "type": "door",
            "tileType": "door",
            "isLocked": 7,
            "rejection": "An ancient door is sealed.",
            "description": "You can see a short inscription on the door, but the script is so ancient you cannot decipher it."
        },
        // castle brandon
        {
            "id": "castle-brandon-entrance-west",
            "type": "door",
            "tileType": "door",
            "requirements": {
                "anyOf": [
                    {
                        "id": "castle-brandon-warden-nemeus-dialogue",
                        "dialogueOutcome": "willPay"
                    },
                    {
                        "id": "castle-brandon-warden-nemeus-dialogue",
                        "dialogueOutcome": "howCanIKnow"
                    },
                    {
                        "id": "castle-brandon-warden-nemeus-dialogue",
                        "dialogueOutcome": "freePassage"
                    },
                    {
                        "id": "castle-brandon-warden-nemeus-dialogue",
                        "dialogueOutcome": "payLess"
                    },
                    {
                        "id": "castle-brandon-warden-nemeus-dialogue",
                        "dialogueOutcome": "meetMarshal"
                    },
                    {
                        "id": "castle-brandon-warden-nemeus-dialogue",
                        "dialogueOutcome": "politeOutcome"
                    },
                    {
                        "id": "castle-brandon-warden-nemeus-dialogue",
                        "dialogueOutcome": "peasantStutter"
                    },
                    {
                        "id": "castle-brandon-warden-nemeus-dialogue",
                        "dialogueOutcome": "putHeadOnSpear"
                    },
                    {
                        "id": "castle-brandon-warden-nemeus-dialogue",
                        "dialogueOutcome": "joking"
                    },
                    {
                        "id": "castle-brandon-warden-nemeus-dialogue",
                        "dialogueOutcome": "rudeOutcome"
                    }
                ]
            },
            "rejection": "",
            "description": "You see an imposing castle gate that can only be opened from the inside."
        },
        {
            "id": "castle-brandon-entrance-east",
            "type": "door",
            "tileType": "door",
            "requirements": {
                "anyOf": [
                    {
                        "id": "castle-brandon-warden-nemeus-dialogue",
                        "dialogueOutcome": "willPay"
                    },
                    {
                        "id": "castle-brandon-warden-nemeus-dialogue",
                        "dialogueOutcome": "howCanIKnow"
                    },
                    {
                        "id": "castle-brandon-warden-nemeus-dialogue",
                        "dialogueOutcome": "freePassage"
                    },
                    {
                        "id": "castle-brandon-warden-nemeus-dialogue",
                        "dialogueOutcome": "payLess"
                    },
                    {
                        "id": "castle-brandon-warden-nemeus-dialogue",
                        "dialogueOutcome": "meetMarshal"
                    },
                    {
                        "id": "castle-brandon-warden-nemeus-dialogue",
                        "dialogueOutcome": "politeOutcome"
                    },
                    {
                        "id": "castle-brandon-warden-nemeus-dialogue",
                        "dialogueOutcome": "peasantStutter"
                    },
                    {
                        "id": "castle-brandon-warden-nemeus-dialogue",
                        "dialogueOutcome": "putHeadOnSpear"
                    },
                    {
                        "id": "castle-brandon-warden-nemeus-dialogue",
                        "dialogueOutcome": "joking"
                    },
                    {
                        "id": "castle-brandon-warden-nemeus-dialogue",
                        "dialogueOutcome": "rudeOutcome"
                    }
                ]
            },
            "rejection": "",
            "description": "You see an imposing castle gate that can only be opened from the inside."
        },
        {
            "id": "castle-brandon-chapel-door-1",
            "type": "door",
            "tileType": "door",
            "rejection": "",
            "description": ""
        },
        {
            "id": "castle-brandon-chapel-door-2",
            "type": "door",
            "tileType": "door",
            "rejection": "",
            "description": ""
        }
    ]
}