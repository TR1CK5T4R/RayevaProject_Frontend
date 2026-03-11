import React from 'react';

export const TagChip = ({ children, className = '', onRemove }) => {
    return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-brand-50 via-white to-indigo-50 border border-brand-100 text-brand-800 shadow-sm ${className}`}>
            {children}
            {onRemove && (
                <button
                    onClick={onRemove}
                    className="ml-1 text-brand-400 hover:text-red-500 focus:outline-none"
                >
                    &times;
                </button>
            )}
        </span>
    );
};
