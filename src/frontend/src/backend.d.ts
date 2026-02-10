import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface DashboardWidget {
    data: string;
    widgetType: string;
}
export interface backendInterface {
    checkIn(trackerName: string, checked: boolean): Promise<void>;
    createNote(title: string, body: string): Promise<void>;
    createTracker(name: string, description: string): Promise<void>;
    deleteNote(title: string): Promise<void>;
    getDashboardWidgets(isAnonymous: boolean): Promise<Array<DashboardWidget>>;
    getNotes(anonymous: boolean): Promise<Array<[string, string]>>;
    getTrackerHistory(trackerName: string, anonymous: boolean): Promise<Array<[bigint, boolean]>>;
    updateNote(title: string, body: string): Promise<void>;
}
