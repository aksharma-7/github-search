import React from "react";

export const LoadingSpinner: React.FC = () => {
    return (
        <div className="flex items-center justify-center py-8">
            <div className="w-6 h-6 border-2 border-gray-200 border-t-blue-500 rounded-full animate-spin"></div>
        </div>
    );
};
