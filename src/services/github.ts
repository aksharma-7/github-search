import type { GitHubSearchResponse } from "../types/github";

const GITHUB_API_BASE = "https://api.github.com";

export class GitHubService {
    private static cache = new Map<string, GitHubSearchResponse>();
    private static controller: AbortController | null = null;

    private static normalizeQuery(query: string) {
        return query.trim().toLowerCase();
    }

    static async searchUsers(query: string): Promise<GitHubSearchResponse> {
        const q = this.normalizeQuery(query);
        if (!q) {
            throw new Error("Search query is required");
        }

        if (this.controller) {
            this.controller.abort();
        }
        this.controller = new AbortController();

        if (this.cache.has(q)) {
            return this.cache.get(q)!;
        }

        const headers: Record<string, string> = {
            Accept: "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
        };

        const token = import.meta.env.VITE_GITHUB_TOKEN as string | undefined;
        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }

        const response = await fetch(
            `${GITHUB_API_BASE}/search/users?q=${encodeURIComponent(
                q
            )}&per_page=10`,
            {
                signal: this.controller.signal,
                headers,
            }
        );

        if (!response.ok) {
            if (response.status === 403) {
                const reset = response.headers.get("x-ratelimit-reset");
                const when = reset
                    ? new Date(Number(reset) * 1000).toLocaleTimeString()
                    : null;
                throw new Error(
                    `API rate limit exceeded.${
                        when ? ` Resets at ${when}.` : ""
                    }`
                );
            }
            if (response.status === 422) {
                throw new Error("Invalid search query.");
            }
            throw new Error("Failed to search users. Please try again.");
        }

        const data = (await response.json()) as GitHubSearchResponse;
        this.cache.set(q, data);
        return data;
    }
}
