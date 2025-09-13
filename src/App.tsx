import { useCallback, useEffect, useState } from "react";
import { Github } from "lucide-react";
import type { GitHubUser } from "./types/github";
import { useDebounce } from "./hooks/useDebounce";
import { GitHubService } from "./services/github";
import { ErrorMessage } from "./components/ErrorMessage";
import { LoadingSpinner } from "./components/LoadinSpinner";
import { UserCard } from "./components/UserCard";
import { SearchInput } from "./components/SearchInput";

function App() {
    const [searchValue, setSearchValue] = useState("");
    const [users, setUsers] = useState<GitHubUser[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [hasSearched, setHasSearched] = useState(false);

    const debouncedSearchValue = useDebounce(searchValue.trim(), 300);

    const searchUsers = useCallback(async (query: string) => {
        if (!query) {
            setUsers([]);
            setHasSearched(false);
            return;
        }

        setHasSearched(true);
        setIsLoading(true);
        setError(null);

        try {
            const response = await GitHubService.searchUsers(query);
            setUsers(response.items);
        } catch (err) {
            if (err instanceof DOMException && err.name === "AbortError") {
                return;
            }
            const errorMessage =
                err instanceof Error
                    ? err.message
                    : "An unexpected error occurred";
            setError(errorMessage);
            setUsers([]);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleRetry = useCallback(() => {
        if (debouncedSearchValue) {
            searchUsers(debouncedSearchValue);
        }
    }, [debouncedSearchValue, searchUsers]);

    useEffect(() => {
        searchUsers(debouncedSearchValue);
    }, [debouncedSearchValue, searchUsers]);

    return (
        <div className="min-h-screen bg-white">
            <div className="max-w-2xl mx-auto px-4">
                <div
                    className={`text-center transition-all duration-500 ${
                        hasSearched ? "pt-6 pb-4" : "pt-32 pb-8"
                    }`}
                >
                    <div
                        className={`inline-flex items-center justify-center transition-all duration-500 ${
                            hasSearched ? "w-8 h-8 mb-2" : "w-16 h-16 mb-6"
                        } bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl shadow-lg`}
                    >
                        <Github className="w-8 h-8 text-white" />
                    </div>
                    {!hasSearched && (
                        <div className="animate-fade-in">
                            <h1 className="text-4xl font-light text-gray-900 mb-2">
                                GitHub Search
                            </h1>
                            <p className="text-gray-600">
                                Find GitHub users instantly
                            </p>
                        </div>
                    )}
                </div>

                <div className="relative mb-8">
                    <SearchInput
                        value={searchValue}
                        onChange={setSearchValue}
                        isLoading={isLoading}
                        placeholder="Search GitHub users..."
                    />
                </div>

                <div className="space-y-4">
                    {error && (
                        <div className="animate-fade-in">
                            <ErrorMessage
                                message={error}
                                onRetry={handleRetry}
                            />
                        </div>
                    )}

                    {isLoading && (
                        <div className="animate-fade-in">
                            <LoadingSpinner />
                        </div>
                    )}

                    {!isLoading && !error && users.length > 0 && (
                        <div className="animate-fade-in space-y-3">
                            {users.map((user, index) => (
                                <div
                                    key={user.id}
                                    className="animate-slide-up"
                                    style={{
                                        animationDelay: `${index * 50}ms`,
                                    }}
                                >
                                    <UserCard user={user} />
                                </div>
                            ))}
                        </div>
                    )}

                    {!isLoading &&
                        !error &&
                        hasSearched &&
                        users.length === 0 &&
                        debouncedSearchValue && (
                            <div className="animate-fade-in text-center py-8">
                                <p className="text-gray-500">
                                    No results found for{" "}
                                    <span className="font-medium">
                                        "{debouncedSearchValue}"
                                    </span>
                                </p>
                            </div>
                        )}
                </div>
            </div>
        </div>
    );
}

export default App;
