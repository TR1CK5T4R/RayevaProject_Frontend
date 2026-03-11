import { DataTable } from '../ui/DataTable';
import { Badge } from '../ui/Badge';
import { AlertCircle } from 'lucide-react';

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

function IntentPill({ intent }) {
    const colors = {
        'Refund Request': 'bg-amber-100 text-amber-800 border-amber-200',
        'Order Query': 'bg-blue-100 text-blue-800 border-blue-200',
        'General Inquiry': 'bg-brand-100 text-brand-800 border-brand-200',
    };
    return (
        <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium border ${colors[intent] ?? colors['General Inquiry']}`}>
            {intent}
        </span>
    );
}

function ConversationTable({ conversations, selectedId, onSelect }) {
    if (conversations.length === 0) {
        return (
            <div className="rounded-xl border border-brand-100 bg-white flex items-center justify-center py-16 text-sm text-brand-500 shadow-sm">
                No conversations match the current filter.
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-brand-100 bg-white shadow-sm overflow-hidden flex flex-col min-h-0 relative">
            <div className="overflow-x-auto min-h-0">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm relative">
                    <thead className="sticky top-0 bg-brand-50 z-10 shadow-sm">
                        <tr className="border-b border-brand-100">
                            {['Conversation ID', 'User ID', 'Last Message', 'Intent', 'Escalated', 'Timestamp'].map(
                                (col) => (
                                    <th key={col} className="whitespace-nowrap px-5 py-4 text-xs font-semibold text-brand-800 uppercase tracking-wide">
                                        {col}
                                    </th>
                                )
                            )}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-100 relative">
                        {conversations.map((conv) => {
                            const isSelected = conv.id === selectedId;
                            const isEscalated = conv.escalated;

                            return (
                                <tr
                                    key={conv.id}
                                    onClick={() => onSelect(conv)}
                                    className={`cursor-pointer transition-colors duration-200 ${isSelected
                                            ? 'bg-brand-50/80 ring-1 ring-inset ring-brand-400/50'
                                            : isEscalated
                                                ? 'bg-red-50/40 hover:bg-red-50/80'
                                                : 'hover:bg-brand-50/40'
                                        }`}
                                >
                                    <td className="relative px-5 py-4">
                                        {isEscalated && (
                                            <span className="absolute inset-y-0 left-0 w-1 bg-red-500 rounded-r" />
                                        )}
                                        <span className="font-mono text-xs font-medium text-brand-900">{conv.id}</span>
                                    </td>
                                    <td className="px-5 py-4">
                                        <span className="font-mono text-xs text-brand-600">{conv.userId}</span>
                                    </td>
                                    <td className="max-w-[220px] px-5 py-4">
                                        <span className="line-clamp-2 text-xs text-brand-800 leading-relaxed">{conv.lastMessage}</span>
                                    </td>
                                    <td className="px-5 py-4">
                                        <IntentPill intent={conv.intent} />
                                    </td>
                                    <td className="px-5 py-4">
                                        {isEscalated ? (
                                            <Badge variant="error" className="py-0.5 px-2 bg-red-100 text-red-700 border border-red-200 gap-1 font-semibold">
                                                <AlertCircle size={12} className="text-red-500" />
                                                Yes
                                            </Badge>
                                        ) : (
                                            <span className="text-brand-400 text-xs font-medium">No</span>
                                        )}
                                    </td>
                                    <td className="whitespace-nowrap px-5 py-4 text-xs text-brand-500 font-medium">
                                        {formatDate(conv.timestamp)}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default ConversationTable;
