import React from "react";
import { Search, Users } from "lucide-react";

interface EmptyStateProps {
    type: "initial" | "no-results";
    searchQuery?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
    type,
    searchQuery,
}) => {
    if (type === "initial") {
        return (
            <div className="text-center py-16">
                <div className="mx-auto w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mb-6">
                    <Users className="w-12 h-12 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-3">
                    Discover GitHub Users
                </h3>
                <p className="text-gray-500 max-w-sm mx-auto">
                    Start typing to search for GitHub users and explore their
                    profiles
                </p>
            </div>
        );
    }

    return (
        <div className="text-center py-16">
            <div className="mx-auto w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mb-6">
                <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-3">
                No users found
            </h3>
            <p className="text-gray-500 max-w-sm mx-auto">
                We couldn't find any users matching{" "}
                <span className="font-medium text-gray-700">
                    "{searchQuery}"
                </span>
                <br />
                Try a different search term
            </p>
        </div>
    );
};
