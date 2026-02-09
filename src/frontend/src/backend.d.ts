import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Note {
    id: string;
    blob: ExternalBlob;
    name: string;
    uploadTime: Time;
}
export type Time = bigint;
export interface backendInterface {
    addNote(schoolClassName: string, subjectName: string, noteId: string, noteName: string, file: ExternalBlob): Promise<void>;
    addSubject(schoolClassName: string, subjectName: string): Promise<void>;
    createSchoolClass(schoolClassName: string): Promise<void>;
    getAllSchoolClasses(): Promise<Array<string>>;
    getLatestNotes(schoolClassName: string, subjectName: string): Promise<Array<Note>>;
    getNoteBlob(schoolClassName: string, noteId: string): Promise<ExternalBlob | null>;
    getSubjectsForSchoolClass(schoolClassName: string): Promise<Array<string>>;
}
