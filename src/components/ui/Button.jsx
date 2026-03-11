import React from 'react';

export const Button = ({
    children,
    variant = 'primary',
    className = '',
    ...props
}) => {
    const baseStyle = "inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60";

    const variants = {
        primary: "bg-gradient-to-r from-brand-400 via-brand-500 to-brand-600 text-white shadow-md hover:brightness-110 hover:-translate-y-0.5 hover:shadow-lg focus:ring-indigo-500",
        secondary: "bg-white text-brand-900 border border-brand-100 hover:border-indigo-400 hover:text-indigo-600 hover:-translate-y-0.5 hover:shadow-md focus:ring-indigo-400",
        outline: "border border-brand-200 text-brand-800 bg-white/70 hover:bg-brand-50/80 hover:border-brand-400 focus:ring-brand-400",
        danger: "bg-red-600 text-white hover:bg-red-500 hover:-translate-y-0.5 hover:shadow-lg focus:ring-red-500"
    };

    return (
        <button
            className={`${baseStyle} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};
