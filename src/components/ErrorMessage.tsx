import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorMessageProps {
    message: string;
    onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
    message,
    onRetry,
}) => {
    return (
        <div className="text-center py-8">
            <div className="flex items-center justify-center mb-4">
                <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
                <span className="text-red-600 font-medium">Error</span>
            </div>
            <p className="text-gray-600 mb-4">{message}</p>
            {onRetry && (
                <button
                    onClick={onRetry}
                    className="inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors duration-200 text-sm font-medium"
                >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Try Again
                </button>
            )}
        </div>
    );
};
