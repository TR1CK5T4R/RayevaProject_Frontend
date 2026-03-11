const MODULES = [
    { value: 'all', label: 'All Modules' },
    { value: 'Category Generator', label: 'Category Generator' },
    { value: 'Proposal Generator', label: 'Proposal Generator' },
    { value: 'Support Bot', label: 'Support Bot' },
];

const STATUSES = [
    { value: 'all', label: 'All' },
    { value: 'success', label: 'Success' },
    { value: 'error', label: 'Error' },
];

function Select({ id, value, onChange, options }) {
    return (
        <select
            id={id}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="rounded-lg border border-brand-200 bg-white px-3 py-2 text-sm text-brand-900 transition focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium shadow-sm hover:border-brand-300 cursor-pointer"
        >
            {options.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
            ))}
        </select>
    );
}

function DateInput({ id, value, onChange, label }) {
    return (
        <div className="flex items-center gap-2">
            <label htmlFor={id} className="text-xs font-medium text-brand-600 uppercase tracking-wider">{label}</label>
            <input
                id={id}
                type="date"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="rounded-lg border border-brand-200 bg-white px-3 py-2 text-sm text-brand-900 transition focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium shadow-sm hover:border-brand-300"
            />
        </div>
    );
}

function LogsFilterPanel({ filters, onChange, onClear }) {
    const hasActiveFilters =
        filters.module !== 'all' ||
        filters.status !== 'all' ||
        filters.from !== '' ||
        filters.to !== '';

    return (
        <div className="flex flex-col sm:flex-row flex-wrap items-center gap-4 bg-white p-4 rounded-xl border border-brand-100 shadow-sm">
            <Select
                id="log-module-filter"
                value={filters.module}
                onChange={(v) => onChange('module', v)}
                options={MODULES}
            />

            <div className="flex bg-brand-50 p-1 rounded-lg border border-brand-100 shadow-inner">
                {STATUSES.map((s) => {
                    const isActive = filters.status === s.value;
                    return (
                        <button
                            key={s.value}
                            onClick={() => onChange('status', s.value)}
                            className={`rounded-md px-4 py-1.5 text-sm font-semibold transition-all duration-200 ${isActive
                                    ? s.value === 'success'
                                        ? 'bg-white text-green-700 shadow-sm ring-1 ring-black/5'
                                        : s.value === 'error'
                                            ? 'bg-white text-red-600 shadow-sm ring-1 ring-black/5'
                                            : 'bg-white text-brand-900 shadow-sm ring-1 ring-black/5'
                                    : 'text-brand-500 hover:text-brand-800'
                                }`}
                        >
                            {s.label}
                        </button>
                    );
                })}
            </div>

            <div className="flex flex-wrap items-center gap-4 border-l border-brand-100 pl-4">
                <DateInput id="log-from" value={filters.from} onChange={(v) => onChange('from', v)} label="From" />
                <DateInput id="log-to" value={filters.to} onChange={(v) => onChange('to', v)} label="To" />
            </div>

            {hasActiveFilters && (
                <button
                    onClick={onClear}
                    className="ml-auto rounded-lg px-3 py-2 text-sm font-semibold text-brand-500 transition hover:bg-brand-50 hover:text-brand-900 flex items-center gap-1.5"
                >
                    <span>✕</span> Clear filters
                </button>
            )}
        </div>
    );
}

export default LogsFilterPanel;
