import { useState } from 'react';
import JsonViewer from './JsonViewer';
import { ChevronDown, Eye } from 'lucide-react';
import { Modal } from '../ui/Modal';

function formatDate(iso) {
    try {
        return new Date(iso).toLocaleString(undefined, {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    } catch {
        return iso;
    }
}

function truncate(val, max = 80) {
    if (!val) return '—';
    const str = typeof val === 'object' ? JSON.stringify(val) : String(val);
    return str.length > max ? str.slice(0, max) + '…' : str;
}

function ModulePill({ module }) {
    const colors = {
        'Category Generator': 'bg-purple-100 text-purple-700 border-purple-200',
        'Proposal Generator': 'bg-blue-100 text-blue-700 border-blue-200',
        'Support Bot': 'bg-teal-100 text-teal-700 border-teal-200',
    };
    return (
        <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide border ${colors[module] ?? 'bg-brand-50 text-brand-600 border-brand-200'}`}>
            {module}
        </span>
    );
}

function StatusBadge({ status, latencyMs }) {
    const isOk = status === 'success';
    return (
        <div className="flex flex-col items-start gap-1">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold border ${isOk ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'
                }`}>
                <span className={`h-1.5 w-1.5 rounded-full ${isOk ? 'bg-green-500' : 'bg-red-500 animate-pulse'}`} />
                {isOk ? 'Success' : 'Error'}
            </span>
            <span className="pl-1 text-[10px] font-medium text-brand-400">{latencyMs}ms</span>
        </div>
    );
}

function LogRow({ log }) {
    const [open, setOpen] = useState(false);
    const [promptModalOpen, setPromptModalOpen] = useState(false);

    const promptDisplay = typeof log.prompt === 'object' ? log.prompt?.user ?? log.prompt : log.prompt;
    const responseDisplay = log.status === 'error' ? log.error : (typeof log.response === 'object' ? JSON.stringify(log.response) : log.response);

    return (
        <>
            <tr
                onClick={() => setOpen((o) => !o)}
                className={`cursor-pointer transition-colors duration-200 group ${open ? 'bg-brand-50/70 border-brand-100' : 'bg-white hover:bg-brand-50/40 border-b border-brand-50'
                    }`}
            >
                <td className="w-10 px-4 py-4 text-center">
                    <ChevronDown
                        size={16}
                        className={`text-brand-400 transition-transform duration-300 group-hover:text-brand-600 ${open ? 'rotate-180' : ''}`}
                    />
                </td>
                <td className="px-4 py-4">
                    <ModulePill module={log.module} />
                </td>
                <td className="max-w-[240px] px-4 py-4 text-sm text-brand-800">
                    <div className="flex items-start gap-2">
                        <span className="line-clamp-2 leading-snug flex-1">
                            {truncate(promptDisplay, 100)}
                        </span>
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                setPromptModalOpen(true);
                            }}
                            className="mt-0.5 inline-flex items-center gap-1 rounded-full border border-brand-100 bg-white px-2 py-0.5 text-[11px] font-semibold text-brand-500 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                        >
                            <Eye size={11} />
                            View
                        </button>
                    </div>
                </td>
                <td className="max-w-[240px] px-4 py-4 text-sm text-brand-700">
                    <span className={`line-clamp-2 leading-snug ${log.status === 'error' ? 'text-red-500 font-medium' : ''}`}>
                        {truncate(responseDisplay, 100)}
                    </span>
                </td>
                <td className="px-4 py-4">
                    <StatusBadge status={log.status} latencyMs={log.latencyMs} />
                </td>
                <td className="whitespace-nowrap px-4 py-4 text-xs font-medium text-brand-500">
                    {formatDate(log.timestamp)}
                </td>
            </tr>

            {open && (
                <tr>
                    <td colSpan={6} className="p-0 border-b border-brand-100 bg-brand-50/30">
                        <div className="mx-4 my-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
                            <JsonViewer label="Full Prompt" data={log.prompt} />

                            {log.status === 'error' ? (
                                <div className="flex flex-col gap-2">
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-red-500">Error Stack</span>
                                    <div className="max-h-80 overflow-auto rounded-xl border border-red-200 bg-red-50 p-4 text-xs leading-relaxed text-red-700 shadow-sm font-mono whitespace-pre-wrap">
                                        {log.error}
                                    </div>
                                </div>
                            ) : (
                                <JsonViewer label="AI Response" data={log.response} />
                            )}
                        </div>
                    </td>
                </tr>
            )}

            <Modal
                open={promptModalOpen}
                onClose={() => setPromptModalOpen(false)}
                title="Full prompt & metadata"
            >
                <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 text-xs text-brand-600">
                        <div>
                            <div className="font-semibold uppercase tracking-wide text-[11px]">Module</div>
                            <div className="mt-1 text-brand-900">{log.module}</div>
                        </div>
                        <div>
                            <div className="font-semibold uppercase tracking-wide text-[11px]">Status</div>
                            <div className="mt-1 text-brand-900">{log.status}</div>
                        </div>
                        <div>
                            <div className="font-semibold uppercase tracking-wide text-[11px]">Latency</div>
                            <div className="mt-1 text-brand-900">{log.latencyMs}ms</div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="text-xs font-semibold uppercase tracking-wide text-brand-500">
                            Prompt payload
                        </div>
                        <div className="max-h-[50vh] overflow-auto rounded-xl bg-brand-50/70 border border-brand-100 p-3 text-xs font-mono text-brand-800 leading-relaxed">
                            {typeof log.prompt === 'string' ? log.prompt : JSON.stringify(log.prompt, null, 2)}
                        </div>
                    </div>
                </div>
            </Modal>
        </>
    );
}

export default LogRow;
