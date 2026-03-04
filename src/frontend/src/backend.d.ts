import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SearchResult {
    tools: Array<Tool>;
    totalResults: bigint;
}
export interface Tool {
    id: bigint;
    upvotes: bigint;
    featured: boolean;
    websiteUrl: string;
    name: string;
    tags: Array<string>;
    description: string;
    category: string;
    pricingModel: string;
    longDescription: string;
    dateAdded: bigint;
}
export interface backendInterface {
    addTool(name: string, description: string, longDescription: string, category: string, tags: Array<string>, websiteUrl: string, pricingModel: string, featured: boolean): Promise<bigint>;
    getAllCategories(): Promise<Array<string>>;
    getFeaturedTools(): Promise<Array<Tool>>;
    getMostUpvotedTools(): Promise<Array<Tool>>;
    getToolById(id: bigint): Promise<Tool | null>;
    getToolsByCategory(category: string): Promise<Array<Tool>>;
    getTotalToolCount(): Promise<bigint>;
    initialize(): Promise<void>;
    listAllTools(searchText: string | null, categoryFilter: string | null): Promise<SearchResult>;
    upvoteTool(id: bigint): Promise<void>;
}
