import React from 'react';

export const StatCard = ({ title, value, icon: Icon, description, trend, className = '' }) => {
    return (
        <div
            className={`relative bg-card rounded-2xl shadow-sm border border-brand-100/80 p-6 flex items-start gap-4 transition-all duration-200 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-500/20 ${className}`}
        >
            <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 bg-gradient-to-r from-brand-400/5 via-indigo-500/5 to-accent-orange/5 group-hover:opacity-100" />
            {Icon && (
                <div className="p-3 rounded-xl bg-gradient-to-br from-brand-50 via-brand-100 to-indigo-50 text-brand-600 flex-shrink-0 shadow-sm">
                    <Icon size={24} />
                </div>
            )}
            <div className="flex flex-col">
                <h3 className="text-sm font-semibold text-brand-800 tracking-tight">{title}</h3>
                <p className="mt-1 text-2xl font-bold text-brand-900 tracking-tight">{value}</p>
                {(description || trend) && (
                    <div className="mt-2 text-xs flex items-center gap-1.5 text-brand-500">
                        {trend === 'up' && <span className="text-emerald-500 font-semibold">↑</span>}
                        {trend === 'down' && <span className="text-red-500 font-semibold">↓</span>}
                        <span>{description}</span>
                    </div>
                )}
            </div>
        </div>
    );
};
