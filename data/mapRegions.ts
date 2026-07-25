export type MapRegion = {
    id: "europe" | "asia" | "africa" | "americas";
    label: string;
    x: number;
    y: number;
};

export const mapRegions: MapRegion[] = [
    {
        id: "europe",
        label: "Europe",
        x: 0.55,
        y: 0.15,
    },
    {
        id: "asia",
        label: "Asia",
        x: 0.7,
        y: 0.35,
    },
    {
        id: "africa",
        label: "Africa",
        x: 0.52,
        y: 0.55,
    },
    {
        id: "americas",
        label: "Americas",
        x: 0.2,
        y: 0.4,
    },
];