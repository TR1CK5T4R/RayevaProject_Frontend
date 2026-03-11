const FILTERS = [
    { id: 'all', label: 'All Conversations', icon: '💬' },
    { id: 'escalated', label: 'Escalated Only', icon: '🔴' },
    { id: 'order', label: 'Order Queries', icon: '📦' },
    { id: 'refund', label: 'Refund Requests', icon: '💸' },
];

function FilterPanel({ active, onChange }) {
    return (
        <div className="flex flex-wrap gap-2 mb-2">
            {FILTERS.map((f) => {
                const isActive = active === f.id;
                return (
                    <button
                        key={f.id}
                        onClick={() => onChange(f.id)}
                        className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 border ${isActive
                                ? 'border-brand-500 bg-brand-50 text-brand-700 shadow-sm'
                                : 'border-brand-100 bg-white text-brand-600 hover:border-brand-300 hover:bg-brand-50/50'
                            }`}
                    >
                        <span>{f.icon}</span>
                        <span>{f.label}</span>
                    </button>
                );
            })}
        </div>
    );
}

export default FilterPanel;
