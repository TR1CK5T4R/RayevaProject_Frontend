import React from 'react';

export const Skeleton = ({ className = '' }) => {
    return (
        <div className={`animate-pulse bg-brand-100 rounded ${className}`} />
    );
};

export const CardSkeleton = () => (
    <div className="bg-card rounded-xl shadow-sm border border-brand-100 p-6 flex flex-col gap-4">
        <Skeleton className="h-6 w-1/3" />
        <Skeleton className="h-4 w-1/2" />
        <div className="mt-4 flex flex-col gap-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
        </div>
    </div>
);

export const TableRowSkeleton = ({ columns = 4 }) => (
    <div className="flex gap-4 p-4 border-b border-brand-100 items-center">
        {Array.from({ length: columns }).map((_, i) => (
            <Skeleton key={i} className="h-4 w-full" />
        ))}
    </div>
);
