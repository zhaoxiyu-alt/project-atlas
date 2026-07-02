export type Person = {
    name: string;
    title: string;
    country: string;
    description: string;
};

export type Event = {
    title: string;
    location: string;
    description: string;
    impact: string;
};

export type Region = {
    summary: string;
    powers: string[];
    people: Person[];
    events: Event[];
};

export type World = {
    europe: Region;
    asia: Region;
    africa: Region;
    americas: Region;
};

export type YearData = {
    title: string;
    era: string;
    summary: string;

    world: World;

    keyEvents: string[];
};