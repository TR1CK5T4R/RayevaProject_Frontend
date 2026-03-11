import React from 'react';

export const Card = ({ children, className = '', ...props }) => {
    return (
        <div
            className={`bg-card rounded-xl shadow-sm border border-brand-100 p-6 transition-all duration-200 hover:shadow-md hover:-translate-y-1 ${className}`}
            {...props}
        >
            {children}
        </div>
    );
};
