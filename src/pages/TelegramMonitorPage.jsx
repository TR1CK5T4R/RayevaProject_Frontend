import { useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { fetchConversations } from '../services/supportService';
import FilterPanel from '../components/support/FilterPanel';
import ConversationTable from '../components/support/ConversationTable';
import ChatViewer from '../components/support/ChatViewer';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Card } from '../components/ui/Card';
import { StatCard } from '../components/ui/StatCard';
import { MessageSquare, AlertTriangle, Package, Receipt } from 'lucide-react';

function StatsBar({ conversations }) {
    const total = conversations.length;
    const escalated = conversations.filter((c) => c.escalated).length;
    const orders = conversations.filter((c) => c.intent === 'Order Query').length;
    const refunds = conversations.filter((c) => c.intent === 'Refund Request').length;

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
                title="Support conversations"
                value={total}
                icon={MessageSquare}
                description="Active threads"
            />
            <StatCard
                title="Escalated"
                value={escalated}
                icon={AlertTriangle}
                description="Needs human review"
                trend={escalated > 0 ? 'up' : undefined}
            />
            <StatCard
                title="Order queries"
                value={orders}
                icon={Package}
                description="Commerce-focused"
            />
            <StatCard
                title="Refund requests"
                value={refunds}
                icon={Receipt}
                description="Critical journeys"
            />
        </div>
    );
}

function TelegramMonitorPage() {
    const [activeFilter, setActiveFilter] = useState('all');
    const [selectedConversation, setSelectedConversation] = useState(null);

    const { data: conversations = [], isLoading: loading } = useQuery({
        queryKey: ['conversations'],
        queryFn: fetchConversations,
    });

    const filtered = useMemo(() => {
        switch (activeFilter) {
            case 'escalated':
                return conversations.filter((c) => c.escalated);
            case 'order':
                return conversations.filter((c) => c.intent === 'Order Query');
            case 'refund':
                return conversations.filter((c) => c.intent === 'Refund Request');
            default:
                return conversations;
        }
    }, [conversations, activeFilter]);

    function handleFilterChange(filter) {
        setActiveFilter(filter);
        if (selectedConversation) {
            const stillVisible =
                filter === 'all' ||
                (filter === 'escalated' && selectedConversation.escalated) ||
                (filter === 'order' && selectedConversation.intent === 'Order Query') ||
                (filter === 'refund' && selectedConversation.intent === 'Refund Request');
            if (!stillVisible) setSelectedConversation(null);
        }
    }

    return (
        <div className="flex h-full flex-col gap-6 max-w-full">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <SectionHeader
                    title="Telegram Support Bot Monitor"
                    description="Track AI-powered support across commerce journeys and escalate conversations that need humans."
                    className="mb-0"
                />
                <div className="text-xs text-brand-500 font-medium">
                    Endpoint:{' '}
                    <span className="font-mono bg-brand-50 px-1.5 py-0.5 rounded border border-brand-100 text-brand-800">
                        GET /support/conversations
                    </span>
                </div>
            </div>

            {!loading && <StatsBar conversations={conversations} />}

            <div className="flex flex-col flex-1 gap-4 min-h-0">
                <FilterPanel active={activeFilter} onChange={handleFilterChange} />

                {loading ? (
                    <div className="flex-1 flex w-full items-center justify-center py-20 bg-white rounded-xl border border-brand-100 shadow-sm">
                        <div className="flex flex-col items-center gap-3">
                            <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-100 border-t-brand-500" />
                            <span className="text-sm font-medium text-brand-500">Loading conversations…</span>
                        </div>
                    </div>
                ) : (
                    <div
                        className={`flex flex-col lg:flex-row flex-1 gap-6 min-h-0 items-start ${selectedConversation ? 'w-full' : ''
                            }`}
                    >
                        {/* Left: Conversation list */}
                        <div className="flex-1 min-w-0 transition-all duration-300 w-full">
                            <ConversationTable
                                conversations={filtered}
                                selectedId={selectedConversation?.id}
                                onSelect={setSelectedConversation}
                            />
                        </div>

                        {/* Right: Chat view */}
                        {selectedConversation && (
                            <div className="w-full lg:w-[400px] xl:w-[460px] lg:sticky lg:top-[5.5rem] h-[600px] lg:h-[calc(100vh-12rem)] flex-shrink-0">
                                <ChatViewer
                                    conversation={selectedConversation}
                                    onClose={() => setSelectedConversation(null)}
                                />
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default TelegramMonitorPage;
