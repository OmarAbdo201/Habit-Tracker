export type Habit = {
    id: string,
    name: string,
}

export type Completions = Record<string, string[]>;


export type DailyPoint  = {
    day : string,
    count: number;
}