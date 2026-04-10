import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface EmergencyContact {
    email: string;
    phone: string;
}
export type AlertResult = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export interface backendInterface {
    getContact(): Promise<EmergencyContact | null>;
    sendAlert(): Promise<AlertResult>;
    setContact(phone: string, email: string): Promise<void>;
}
