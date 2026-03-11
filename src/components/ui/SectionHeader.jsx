import React from 'react';

export const SectionHeader = ({ title, description, className = '' }) => {
    return (
        <div className={`mb-6 ${className}`}>
            <h2 className="text-xl font-semibold text-brand-900">{title}</h2>
            {description && <p className="text-sm text-brand-800 mt-1">{description}</p>}
        </div>
    );
};
