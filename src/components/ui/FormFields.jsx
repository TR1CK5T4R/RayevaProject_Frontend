import React from 'react';

export const InputField = ({ label, error, className = '', ...props }) => {
    return (
        <div className={`flex flex-col gap-1.5 ${className}`}>
            {label && <label className="text-sm font-medium text-brand-900">{label}</label>}
            <input
                className={`rounded-lg border px-3 py-2 text-brand-900 bg-card focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors ${error ? 'border-red-500 focus:ring-red-500' : 'border-brand-100 hover:border-brand-400'
                    }`}
                {...props}
            />
            {error && <span className="text-xs text-red-500">{error}</span>}
        </div>
    );
};

export const TextareaField = ({ label, error, className = '', ...props }) => {
    return (
        <div className={`flex flex-col gap-1.5 ${className}`}>
            {label && <label className="text-sm font-medium text-brand-900">{label}</label>}
            <textarea
                className={`rounded-lg border px-3 py-2 text-brand-900 bg-card focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors ${error ? 'border-red-500 focus:ring-red-500' : 'border-brand-100 hover:border-brand-400'
                    }`}
                {...props}
            />
            {error && <span className="text-xs text-red-500">{error}</span>}
        </div>
    );
};
