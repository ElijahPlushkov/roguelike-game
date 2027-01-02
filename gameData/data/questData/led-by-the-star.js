export const questData = {
    "id": "led-by-the-star",
    "title": "Led by the Star",
    "states": [
        {
            "id": "negotiation-assistance",
            "description": "Laro Star, a solo merchant from the Nalcarian Isles, asked you to negotiate free passage at Castle Brandon."
        },
        {
            "id": "negotiation-failure",
            "description": "You failed to negotiate a free caravan passage for Laro with Marshal Ronek. Laro will surely be disappointed."
        },
        {
            "id": "negotiation-success",
            "description": "You persuaded Marshal Ronek to grant a free passage for Laro. The merchant will be excited to hear the news."
        },
        {
            "id": "make-detour",
            "description": "Laro is resolute to find another way to Chyceen. He asked you to meet him at the river south of Castle Brandon."
        },
        {
            "id": "make-detour-refusal",
            "description": "You refused to assist Laro any further. He left you without saying a word.",
            "flag": "finish",
            "reward": ""
        },
        {
            "id": "make-detour-success",
            "description": "Both Laro and his centipede made it out to the other bank. After a short respite, they immediately set off to Chyceen.",
            "flag": "finish",
            "reward": {
                "luck": 1,
                "reputation": 3
            }
        },
        {
            "id": "make-detour-failure",
            "description": "To his great dismay, Laro lost his centipede and all his goods in the whirling currents of a mountain river.",
            "flag": "finish",
            "reward": {
                "luck": 1
            }
        },
        {
            "id": "straightforward",
            "description": "Laro was happy to hear the news of your diplomatic victory. He immediately set off to Chyceen.",
            "flag": "finish",
            "reward": {
                "luck": 1,
                "reputation": 3
            }
        }
    ]
}