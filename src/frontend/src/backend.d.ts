import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Signup {
    name: string;
    email: string;
}
export interface Project {
    status: ProjectStatus;
    name: string;
    createdAt: bigint;
    htmlContent?: string;
    prompt: string;
    liveUrl?: string;
}
export interface FAQItem {
    question: string;
    answer: string;
}
export interface BuildPrompt {
    userId: Principal;
    prompt: string;
}
export enum ProjectStatus {
    deployed = "deployed",
    building = "building",
    draft = "draft"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addBuildPrompt(prompt: string): Promise<void>;
    addFAQ(question: string, answer: string): Promise<void>;
    addSignup(name: string, email: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createProject(name: string, prompt: string): Promise<void>;
    createUserProfile(name: string): Promise<void>;
    deleteBuildPrompt(id: bigint): Promise<void>;
    deleteFAQ(id: bigint): Promise<void>;
    getAllFAQs(): Promise<Array<FAQItem>>;
    getAllUserProfilesByAdmin(): Promise<Array<string>>;
    getBuildPrompts(): Promise<Array<BuildPrompt>>;
    getCallerUserProfile(): Promise<string | null>;
    getCallerUserRole(): Promise<UserRole>;
    getOwnProjects(): Promise<Array<Project>>;
    getProjectHtml(projectName: string): Promise<string>;
    getProjectsByUser(userId: Principal): Promise<Array<Project>>;
    getSignups(): Promise<Array<Signup>>;
    getUserProfile(userId: Principal): Promise<string | null>;
    isAdmin(): Promise<boolean>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(name: string): Promise<void>;
    saveProjectHtml(projectName: string, html: string): Promise<void>;
    updateProjectStatus(projectName: string, newStatus: ProjectStatus): Promise<void>;
}
