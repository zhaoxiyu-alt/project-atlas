import type { CountryHistory } from "@/types/year";

export const countries1492: Record<string, CountryHistory> = {
    Spain: {
        overview:
            "Spain completed the Reconquista in 1492 and emerged as one of Europe's most powerful kingdoms. Columbus's voyage in the same year marked the beginning of the Spanish overseas empire.",

        sections: [
            {
                title: "Government",
                content:
                    "Spain was jointly ruled by Ferdinand II of Aragon and Isabella I of Castile, whose marriage united the two kingdoms into a powerful Catholic monarchy.",
            },
            {
                title: "Military",
                content:
                    "The conquest of Granada completed the Reconquista and established Spain as the dominant military power on the Iberian Peninsula.",
            },
            {
                title: "Exploration",
                content:
                    "The Spanish Crown financed Christopher Columbus's westward voyage, opening the Age of Discovery and laying the foundation for a global empire.",
            },
        ],

        people: [],

        events: [],
    },

    France: {
        overview:
            "France was recovering after the Hundred Years' War and gradually rebuilding royal authority under the Valois dynasty.",

        sections: [
            {
                title: "Government",
                content:
                    "France was ruled by King Charles VIII of the House of Valois. The monarchy was strengthening central authority after decades of conflict.",
            },
            {
                title: "Military",
                content:
                    "Although weakened by the Hundred Years' War, France maintained one of Europe's largest standing armies.",
            },
            {
                title: "Diplomacy",
                content:
                    "France sought to consolidate its territory and expand its influence in Italy, beginning the Italian Wars only a few years later.",
            },
        ],

        people: [],

        events: [],
    },
    England: {
        overview:
            "England entered the Tudor era after the Wars of the Roses, beginning a period of political stability under Henry VII.",

        sections: [
            {
                title: "Government",
                content:
                    "Henry VII founded the Tudor dynasty and restored royal authority after decades of civil war.",
            },
            {
                title: "Economy",
                content:
                    "England's economy relied heavily on the wool trade, while overseas commerce gradually expanded.",
            },
            {
                title: "Foreign Affairs",
                content:
                    "England focused on maintaining peace with France and Scotland while strengthening diplomatic alliances through marriage.",
            },
        ],

        people: [],

        events: [],
    },

    "Ottoman Empire": {
        overview:
            "The Ottoman Empire dominated southeastern Europe, Anatolia, and much of the eastern Mediterranean, continuing its rapid expansion.",

        sections: [
            {
                title: "Government",
                content:
                    "The empire was ruled by Sultan Bayezid II, who maintained a highly centralized imperial administration.",
            },
            {
                title: "Military",
                content:
                    "The Janissaries formed one of the world's most effective professional infantry forces, supporting continued territorial expansion.",
            },
            {
                title: "Administration",
                content:
                    "The Ottoman provincial system and tax administration enabled efficient governance across diverse regions.",
            },
        ],

        people: [],

        events: [],
    },
}