export type ISODateString = string;

export interface Job {
    by: string;
    id: number;
    score: number;
    postedTime: number;
    time: ISODateString;
    title: string;
    type: string;
    url: string;
}
