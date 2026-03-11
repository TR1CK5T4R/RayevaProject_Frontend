import React from 'react';

export const Modal = ({ open, title, children, onClose }) => {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-40 flex items-center justify-center px-4 py-8 bg-black/40 backdrop-blur-sm">
            <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
            <div className="relative z-10 w-full max-w-3xl rounded-2xl bg-card border border-brand-100 shadow-2xl shadow-slate-900/40 overflow-hidden">
                <div className="flex items-center justify-between gap-3 border-b border-brand-100 bg-gradient-to-r from-brand-50 via-white to-indigo-50 px-5 py-3">
                    <h2 className="text-sm font-semibold text-brand-900">{title}</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-brand-400 hover:bg-brand-100 hover:text-brand-700 transition-colors"
                        aria-label="Close modal"
                    >
                        <span className="sr-only">Close</span>
                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <div className="max-h-[70vh] overflow-auto p-5">{children}</div>
            </div>
        </div>
    );
};

