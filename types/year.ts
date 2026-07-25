export type CountryMetadata = {
    x: string;
    y: string;
    continent: string;
};

export type CountrySection = {
    title: string;
    content: string;
};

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

export type CountryHistory = {
    overview: string;
    sections: CountrySection[];
    people: Person[];
    events: Event[];
};

/* 首页时间轴 */

export type TimelineEvent = {
    title: string;
    location: string;
    description: string;
};

/* 世界区域 */

export type Region = {
    summary: string;
    powers: string[];
    people: Person[];
    events: Event[];
    countries: string[];
};

export type World = {
    europe: Region;
    asia: Region;
    africa: Region;
    americas: Region;
};

/* 新增：国家数据集合 */

export type CountriesData = Record<string, CountryHistory>;

/* 每一年数据 */

export type YearData = {
    title: string;
    era: string;

    summary: string;

    world: World;

    keyEvents: TimelineEvent[];

    /** 当前年份所有国家数据 */
    countries: CountriesData;
};