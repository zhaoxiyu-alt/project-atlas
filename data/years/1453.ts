import type { YearData } from "@/types/year";

export const year1453: YearData = {
    title: "1453",
    era: "Fall of Constantinople",

    summary:
        "1453 marked the fall of Constantinople. The Byzantine Empire collapsed and the Ottoman Empire emerged as a major power.",

    world: {
        europe: {
            summary:
                "The Ottoman Empire captured Constantinople and ended the Byzantine Empire.",

            powers: [
                "Ottoman Empire",
                "Byzantine Empire",
            ],

            people: [
                {
                    name: "Mehmed II",
                    title: "Ottoman Sultan",
                    country: "Ottoman Empire",
                    description:
                        "Mehmed II conquered Constantinople in 1453.",
                },
                {
                    name: "Constantine XI",
                    title: "Byzantine Emperor",
                    country: "Byzantine Empire",
                    description:
                        "The last Byzantine emperor who died defending Constantinople.",
                },
            ],

            events: [
                {
                    title: "Fall of Constantinople",
                    location: "Constantinople",
                    description:
                        "Ottoman forces captured Constantinople after a siege.",
                    impact:
                        "The Byzantine Empire ended and Ottoman power expanded.",
                },
            ],
        },

        asia: {
            summary:
                "Ming China remained stable while the Ottoman Empire expanded.",

            powers: [
                "Ming Dynasty",
                "Ottoman Empire",
            ],

            people: [],

            events: [],
        },

        africa: {
            summary:
                "North Africa was connected to Mediterranean trade networks.",

            powers: [
                "Mamluk Sultanate",
            ],

            people: [],

            events: [],
        },

        americas: {
            summary:
                "Major indigenous civilizations flourished before European arrival.",

            powers: [
                "Aztec Empire",
                "Inca Empire",
            ],

            people: [],

            events: [],
        },
    },

    keyEvents: [
        "Fall of Constantinople",
    ],
};