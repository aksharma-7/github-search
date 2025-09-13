import React from "react";
import { Search, X } from "lucide-react";

interface SearchInputProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    isLoading?: boolean;
}

export const SearchInput: React.FC<SearchInputProps> = ({
    value,
    onChange,
    placeholder = "Search GitHub users...",
    isLoading = false,
}) => {
    const handleClear = () => {
        onChange("");
    };

    return (
        <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search
                    className={`h-5 w-5 transition-colors duration-300 ${
                        isLoading
                            ? "text-blue-500 animate-pulse"
                            : "text-gray-400 group-focus-within:text-blue-500"
                    }`}
                />
            </div>

            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="block w-full pl-12 pr-12 py-4 text-lg bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:bg-white"
                placeholder={placeholder}
                autoComplete="off"
                spellCheck="false"
            />

            {value && (
                <button
                    onClick={handleClear}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200"
                    aria-label="Clear search"
                >
                    <X className="h-5 w-5" />
                </button>
            )}
        </div>
    );
};
