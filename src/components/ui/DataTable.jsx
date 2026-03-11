import React from 'react';

export const DataTable = ({ columns, data, className = '' }) => {
    return (
        <div className={`bg-card rounded-xl shadow-sm border border-brand-100 overflow-hidden ${className}`}>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-brand-50 border-b border-brand-100 text-brand-800 uppercase text-xs">
                        <tr>
                            {columns.map((col, idx) => (
                                <th key={idx} className="px-6 py-4 font-semibold">{col.header}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-100">
                        {data.map((row, rowIndex) => (
                            <tr key={rowIndex} className="hover:bg-brand-50/50 transition-colors">
                                {columns.map((col, colIndex) => (
                                    <td key={colIndex} className="px-6 py-4 text-brand-900">
                                        {col.cell ? col.cell(row) : row[col.accessor]}
                                    </td>
                                ))}
                            </tr>
                        ))}
                        {data.length === 0 && (
                            <tr>
                                <td colSpan={columns.length} className="px-6 py-8 text-center text-brand-800">
                                    No data available
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
