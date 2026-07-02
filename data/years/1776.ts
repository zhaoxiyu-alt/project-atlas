import type { YearData } from "@/types/year";
export const year1776: YearData = {
    title: "1776",
    era: "American Revolution",

    summary:
        "1776 marked the Declaration of Independence of the United States. Britain faced rebellion in North America while European powers watched closely.",
    keyEvents: [
        "Declaration of Independence",
        "American Revolution",
    ],
    world: {
        europe: {
            summary:
                "Britain attempted to suppress the American colonies. France observed the conflict and later supported the revolution.",

            powers: [
                "Kingdom of Great Britain",
                "Kingdom of France",
            ],

            people: [
                {
                    name: "George III",
                    title: "King of Great Britain",
                    country: "Great Britain",
                    description:
                        "George III ruled Britain during the American Revolution.",
                },

                {
                    name: "Louis XVI",
                    title: "King of France",
                    country: "France",
                    description:
                        "Louis XVI later supported the American Revolution against Britain.",
                },
            ],

            events: [
                {
                    title: "American Revolution",
                    location: "North America",
                    description:
                        "Britain fought to retain control of its American colonies.",
                    impact:
                        "The conflict weakened British control overseas.",
                },
            ],
        },

        asia: {
            summary:
                "Major Asian empires remained dominant, including Qing China and Tokugawa Japan.",

            powers: [
                "Qing Dynasty",
                "Tokugawa Shogunate",
            ],

            people: [],

            events: [],
        },

        africa: {
            summary:
                "Africa remained politically diverse with many kingdoms and trading states.",

            powers: [
                "Kingdom of Kongo",
            ],

            people: [],

            events: [],
        },

        americas: {
            summary:
                "The American colonies declared independence from Britain.",

            powers: [
                "Thirteen Colonies",
            ],

            people: [
                {
                    name: "George Washington",
                    title: "Commander of Continental Army",
                    country: "United States",
                    description:
                        "Washington led American forces during the Revolution.",
                },

                {
                    name: "Thomas Jefferson",
                    title: "Author of Declaration of Independence",
                    country: "United States",
                    description:
                        "Jefferson drafted the Declaration of Independence.",
                },
            ],

            events: [
                {
                    title: "Declaration of Independence",
                    location: "Philadelphia",
                    description:
                        "The colonies declared independence from Britain.",
                    impact:
                        "The United States was born.",
                },
            ],
        },
    },
};