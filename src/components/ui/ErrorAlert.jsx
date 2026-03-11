import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from './Button';

export const ErrorAlert = ({ title = "Something went wrong", message, onRetry, className = '' }) => {
    return (
        <div className={`bg-red-50 border border-red-100 rounded-xl p-6 flex flex-col items-center justify-center text-center ${className}`}>
            <div className="p-3 bg-red-100 text-red-600 rounded-full mb-4">
                <AlertTriangle size={24} />
            </div>
            <h3 className="text-lg font-semibold text-brand-900 mb-2">{title}</h3>
            {message && <p className="text-brand-800 mb-6 max-w-sm">{message}</p>}

            {onRetry && (
                <Button variant="danger" onClick={onRetry} className="gap-2">
                    <RefreshCw size={16} /> {/* Replace with lucide icon */}
                    Retry
                </Button>
            )}
        </div>
    );
};
