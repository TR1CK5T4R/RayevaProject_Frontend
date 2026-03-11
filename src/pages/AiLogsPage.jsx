import { useQuery } from '@tanstack/react-query';
import { useCallback, useRef, useState } from 'react';
import { fetchAILogs } from '../services/logService';
import LogsFilterPanel from '../components/logs/LogsFilterPanel';
import LogsTable from '../components/logs/LogsTable';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Card } from '../components/ui/Card';
import { StatCard } from '../components/ui/StatCard';
import { Activity, CheckCircle2, AlertCircle, GaugeCircle } from 'lucide-react';

const DEFAULT_FILTERS = {
    module: 'all',
    status: 'all',
    from: '',
    to: '',
};

function StatsBar({ logs }) {
    const total = logs.length;
    const success = logs.filter((l) => l.status === 'success').length;
    const errors = logs.filter((l) => l.status === 'error').length;
    const avgLatency =
        total > 0 ? Math.round(logs.reduce((a, l) => a + (l.latencyMs ?? 0), 0) / total) : 0;

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
                title="Total logs"
                value={total}
                icon={Activity}
                description="Across all modules"
            />
            <StatCard
                title="Success"
                value={success}
                icon={CheckCircle2}
                description="Completed runs"
            />
            <StatCard
                title="Errors"
                value={errors}
                icon={AlertCircle}
                description="Failures to investigate"
                trend={errors > 0 ? 'up' : undefined}
            />
            <StatCard
                title="Avg latency"
                value={`${avgLatency}ms`}
                icon={GaugeCircle}
                description="Per request"
            />
        </div>
    );
}

function AiLogsPage() {
    const [filters, setFilters] = useState(DEFAULT_FILTERS);
    const debounceTimer = useRef(null);

    const { data: logs = [], isLoading: loading } = useQuery({
        queryKey: ['ai-logs', filters],
        queryFn: () => fetchAILogs(filters),
    });

    const handleFilterChange = useCallback((key, value) => {
        if (key === 'from' || key === 'to') {
            clearTimeout(debounceTimer.current);
            debounceTimer.current = setTimeout(() => {
                setFilters((f) => ({ ...f, [key]: value }));
            }, 300);
        } else {
            setFilters((f) => ({ ...f, [key]: value }));
        }
    }, []);

    const handleClear = useCallback(() => {
        clearTimeout(debounceTimer.current);
        setFilters(DEFAULT_FILTERS);
    }, []);

    return (
        <div className="flex flex-col gap-6 max-w-full">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <SectionHeader
                    title="AI Logs Viewer"
                    description="Inspect prompts, AI responses, and error traces across all modules."
                    className="mb-0"
                />
                <div className="text-xs text-brand-500 font-medium">
                    Endpoint: <span className="font-mono bg-brand-100 px-1.5 py-0.5 rounded text-brand-800">GET /ai/logs</span>
                </div>
            </div>

            {!loading && <StatsBar logs={logs} />}

            <LogsFilterPanel filters={filters} onChange={handleFilterChange} onClear={handleClear} />

            {loading ? (
                <Card className="flex items-center justify-center py-20 border-dashed">
                    <div className="flex flex-col items-center gap-4">
                        <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-100 border-t-brand-600" />
                        <span className="text-sm font-semibold text-brand-500">Fetching logs…</span>
                    </div>
                </Card>
            ) : (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
                    <LogsTable logs={logs} />
                </div>
            )}
        </div>
    );
}

export default AiLogsPage;
