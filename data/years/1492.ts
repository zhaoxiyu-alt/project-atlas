import type { YearData } from "@/types/year";
import { countries1492 } from "@/data/countries/1492";

export const year1492: YearData = {
  title: "1492 AD",

  era: "Age of Discovery",

  summary:
    "1492 marked one of the greatest turning points in world history. Europe began connecting permanently with the Americas, while powerful empires flourished across Asia, Africa and the Middle East.",

  world: {
    europe: {
      summary:
        "Spain completed the Reconquista. England and France were recovering from long conflicts. The Ottoman Empire dominated southeastern Europe.",

      powers: [
        "Kingdom of Spain",
        "Kingdom of France",
        "Ottoman Empire",
      ],

      people: [
        {
          name: "Ferdinand II",
          title: "King of Aragon",
          country: "Spain",
          description:
            "Ferdinand II helped unify Spain and sponsored Christopher Columbus's voyage in 1492.",
        },
        {
          name: "Isabella I",
          title: "Queen of Castile",
          country: "Spain",
          description:
            "Isabella I ruled Castile and supported Columbus's expedition to the Americas.",
        },
        {
          name: "Bayezid II",
          title: "Ottoman Sultan",
          country: "Ottoman Empire",
          description:
            "Bayezid II strengthened the Ottoman Empire and expanded its influence in Europe and the Mediterranean.",
        },
      ],

      events: [
        {
          title: "Granada fell",
          location: "Granada",
          description:
            "The last Muslim kingdom in Iberia surrendered to Castile.",
          impact:
            "Marked the completion of the Reconquista.",
        },

        {
          title: "Reconquista completed",
          location: "Spain",
          description:
            "Christian kingdoms completed the reconquest of Iberia.",
          impact:
            "Spain emerged as a unified Christian power.",
        },

        {
          title: "Spain unified under Ferdinand and Isabella",
          location: "Spain",
          description:
            "The crowns of Castile and Aragon were united.",
          impact:
            "Created the foundation of modern Spain.",
        },
      ],
      countries: [
        "Spain",
        "France",
        "England",
        "Ottoman Empire"
      ],
    },

    asia: {
      summary:
        "The Ming Dynasty ruled China. The Ashikaga Shogunate governed Japan. India remained divided among regional kingdoms.",

      powers: [
        "Ming Dynasty",
        "Ashikaga Shogunate",
        "Delhi Sultanate",
      ],

      people: [
        {
          name: "Hongzhi Emperor",
          title: "Emperor of Ming China",
          country: "Ming Dynasty",
          description:
            "The Hongzhi Emperor ruled during one of the most stable and prosperous periods of the Ming Dynasty.",
        },
      ],

      events: [
        {
          title: "Ming Dynasty rule",
          location: "China",
          description:
            "The Ming Dynasty governed China during a period of stability.",
          impact:
            "Strengthened China's economy and administration.",
        },

        {
          title: "Indian Ocean trade",
          location: "Indian Ocean",
          description:
            "Trade routes connected Asia, Africa and the Middle East.",
          impact:
            "Promoted cultural and economic exchange.",
        },
      ],
      countries: [
        "Ming Dynasty",
        "Ashikaga Shogunate",
        "Delhi Sultanate",
      ],
    },
    africa: {
      summary:
        "The Songhai Empire became the dominant power in West Africa. Egypt remained under Mamluk rule, while North Africa was influenced by the Ottoman Empire.",

      powers: [
        "Songhai Empire",
        "Mamluk Sultanate",
        "Ottoman Empire",
      ],

      people: [
        {
          name: "Askia Mohammad",
          title: "Songhai Leader",
          country: "Songhai Empire",
          description:
            "Askia Mohammad later became one of the most influential rulers in West African history.",
        },
      ],

      events: [
        {
          title: "Trans-Saharan trade",
          location: "West Africa",
          description:
            "Trade routes connected West Africa with North Africa through the Sahara Desert.",
          impact:
            "Promoted the exchange of gold, salt and culture.",
        },

        {
          title: "Rise of Songhai Empire",
          location: "West Africa",
          description:
            "The Songhai Empire became one of the largest states in African history.",
          impact:
            "Expanded trade and political influence across the region.",
        },
      ],
      countries: [
        "Songhai Empire",
        "Mamluk Sultanate"
      ],
    },

    americas: {
      summary:
        "The Aztec Empire ruled central Mexico. The Inca Empire dominated the Andes. Christopher Columbus reached the Caribbean, beginning sustained contact between Europe and the Americas.",

      powers: [
        "Aztec Empire",
        "Inca Empire",
      ],

      people: [
        {
          name: "Moctezuma's Predecessors",
          title: "Aztec Nobility",
          country: "Aztec Empire",
          description:
            "The Aztec Empire remained the dominant power in central Mexico before European conquest.",
        },
      ],

      events: [
        {
          title: "Columbus reached the Americas",
          location: "Caribbean",
          description:
            "Christopher Columbus arrived in the Americas in 1492.",
          impact:
            "Started sustained contact between Europe and the Americas.",
        },

        {
          title: "Aztec Empire expansion",
          location: "Mesoamerica",
          description:
            "The Aztec Empire dominated much of central Mexico.",
          impact:
            "Established a powerful political and military state.",
        },
      ],
      countries: [
        "Aztec Empire",
        "Inca Empire"
      ],
    },
  },

  keyEvents: [
    {
      title: "Columbus reached the Americas",
      location: "Caribbean",
      description:
        "Christopher Columbus landed in the Caribbean, beginning sustained contact between Europe and the Americas.",
    },
    {
      title: "Fall of Granada",
      location: "Spain",
      description:
        "The last Muslim kingdom on the Iberian Peninsula surrendered to Castile.",
    },
    {
      title: "Reconquista Completed",
      location: "Spain",
      description:
        "Spain unified under Ferdinand and Isabella after centuries of conflict.",
    },
    {
      title: "Ming Dynasty Prosperity",
      location: "China",
      description:
        "The Ming Empire remained one of the world's strongest states.",
    },
    {
      title: "Ottoman Expansion",
      location: "Southeastern Europe",
      description:
        "The Ottoman Empire continued to dominate the eastern Mediterranean.",
    },
  ],

  countries: countries1492,
};
