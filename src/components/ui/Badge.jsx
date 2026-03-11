import React from 'react';

export const Badge = ({ children, variant = 'default', className = '' }) => {
    const variants = {
        default: "bg-brand-50 text-brand-800 border border-brand-100",
        green: "bg-emerald-500/10 text-emerald-700 border border-emerald-200",
        teal: "bg-teal-500/10 text-teal-700 border border-teal-200",
        lime: "bg-lime-500/10 text-lime-700 border border-lime-200",
        error: "bg-red-500/10 text-red-700 border border-red-200",
    };

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide ${variants[variant] || variants.default} ${className}`}>
            {children}
        </span>
    );
};
