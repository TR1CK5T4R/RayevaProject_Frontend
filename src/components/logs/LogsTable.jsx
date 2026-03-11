import LogRow from './LogRow';
import { Card } from '../ui/Card';

const COLUMNS = ['', 'Module', 'Prompt', 'Response / Error', 'Status', 'Timestamp'];

function LogsTable({ logs }) {
    if (logs.length === 0) {
        return (
            <Card className="flex flex-col items-center justify-center gap-3 py-20 border-dashed">
                <span className="text-4xl filter drop-shadow-sm">🔍</span>
                <div className="text-base font-semibold text-brand-900 mt-2">No logs match the current filters.</div>
                <div className="text-sm font-medium text-brand-500">Try adjusting the module, status, or date range.</div>
            </Card>
        );
    }

    return (
        <div className="rounded-xl border border-brand-100 bg-white shadow-sm overflow-hidden flex flex-col">
            <div className="overflow-x-auto min-h-0">
                <table className="w-full min-w-[800px] border-collapse text-left text-sm relative">
                    <thead className="sticky top-0 bg-brand-50 z-10 shadow-sm border-b border-brand-100">
                        <tr>
                            {COLUMNS.map((col, i) => (
                                <th
                                    key={i}
                                    className={`whitespace-nowrap px-4 py-4 text-xs font-bold uppercase tracking-wider text-brand-500 ${i === 0 ? 'w-10' : ''}`}
                                >
                                    {col}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="relative">
                        {logs.map((log) => (
                            <LogRow key={log.id} log={log} />
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="border-t border-brand-100 bg-brand-50/50 px-5 py-3 text-right text-xs font-medium text-brand-500">
                {logs.length} log{logs.length !== 1 ? 's' : ''} • Click any row to expand details
            </div>
        </div>
    );
}

export default LogsTable;
