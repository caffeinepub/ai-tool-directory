import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface NewToolInput {
    url: string;
    name: string;
    description: string;
    logoUrl: string;
    category: Category;
}
export interface Tool {
    id: bigint;
    url: string;
    upvotes: bigint;
    name: string;
    submittedAt: bigint;
    description: string;
    logoUrl: string;
    category: Category;
}
export enum Category {
    Productivity = "Productivity",
    Research = "Research",
    Code = "Code",
    ImageGeneration = "ImageGeneration",
    Writing = "Writing",
    Audio = "Audio",
    Other = "Other",
    Video = "Video"
}
export interface backendInterface {
    filterByCategory(category: Category): Promise<Array<Tool>>;
    getAllTools(): Promise<Array<Tool>>;
    getCategoryName(category: Category): Promise<string>;
    getFeaturedTools(): Promise<Array<Tool>>;
    getTool(id: bigint): Promise<Tool | null>;
    searchTools(keyword: string): Promise<Array<Tool>>;
    submitTool(newTool: NewToolInput): Promise<bigint>;
    upvoteTool(id: bigint): Promise<void>;
}
