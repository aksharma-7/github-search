import React, { memo } from "react";
import { ExternalLink, User } from "lucide-react";
import type { GitHubUser } from "../types/github";

interface UserCardProps {
    user: GitHubUser;
}

const UserCardComponent: React.FC<UserCardProps> = ({ user }) => {
    return (
        <div className="bg-white rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200 p-4 group cursor-pointer">
            <div className="flex items-center space-x-4">
                <div className="relative">
                    <img
                        src={user.avatar_url}
                        alt={`${user.login}'s avatar`}
                        className="w-10 h-10 rounded-full object-cover"
                        loading="lazy"
                    />
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                        <h3 className="text-base font-medium text-blue-600 hover:text-blue-800 truncate transition-colors duration-200">
                            {user.login}
                        </h3>
                        {user.type === "Organization" && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600">
                                <User className="w-3 h-3 mr-1" />
                                Org
                            </span>
                        )}
                    </div>
                    <p className="text-sm text-green-600 truncate">
                        {user.html_url}
                    </p>
                </div>

                <a
                    href={user.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-8 h-8 rounded-full text-gray-400 hover:text-blue-600 transition-colors duration-200"
                    aria-label={`View ${user.login}'s GitHub profile`}
                >
                    <ExternalLink className="w-4 h-4" />
                </a>
            </div>
        </div>
    );
};

export const UserCard = memo(UserCardComponent);
