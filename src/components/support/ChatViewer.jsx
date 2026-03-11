import { useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchMessages } from '../../services/supportService';
import MessageBubble from './MessageBubble';
import { Badge } from '../ui/Badge';

function SkeletonBubble({ right }) {
    return (
        <div className={`flex w-full gap-2 ${right ? 'flex-row-reverse' : 'flex-row'}`}>
            <div className="h-8 w-8 shrink-0 animate-pulse rounded-full bg-brand-100" />
            <div
                className={`h-10 animate-pulse rounded-2xl bg-brand-50 ${right ? 'w-48' : 'w-64'}`}
            />
        </div>
    );
}

function ChatViewer({ conversation, onClose }) {
    const bottomRef = useRef(null);

    const { data: messages = [], isLoading: loading } = useQuery({
        queryKey: ['messages', conversation?.id],
        queryFn: () => fetchMessages(conversation?.id),
        enabled: !!conversation?.id,
    });

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    if (!conversation) return null;

    return (
        <div className="flex h-full flex-col rounded-xl border border-brand-100 bg-white shadow-md overflow-hidden animate-in fade-in slide-in-from-right-4 duration-300">
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-brand-100 bg-brand-50 px-5 py-4">
                <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-semibold text-brand-900">{conversation.id}</span>
                        {conversation.escalated && (
                            <Badge variant="error" className="py-0.5 px-2 bg-red-100 text-red-700 border border-red-200">
                                <span className="h-1.5 w-1.5 rounded-full bg-red-500 mr-1.5" />
                                Escalated
                            </Badge>
                        )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs text-brand-500">User: <span className="text-brand-800 font-medium">{conversation.userId}</span></span>
                        <span className="text-brand-300 mx-1">•</span>
                        <span className="rounded-full bg-white px-2.5 py-0.5 text-xs text-brand-600 border border-brand-100 font-medium tracking-wide">
                            {conversation.intent}
                        </span>
                    </div>
                </div>
                <button
                    onClick={onClose}
                    className="shrink-0 rounded-lg p-1.5 text-brand-400 transition hover:bg-brand-200 hover:text-brand-600"
                    aria-label="Close chat"
                >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-5 py-6 bg-brand-50/30">
                <div className="flex flex-col gap-5">
                    {loading ? (
                        <>
                            <SkeletonBubble right={false} />
                            <SkeletonBubble right={true} />
                            <SkeletonBubble right={false} />
                            <SkeletonBubble right={true} />
                        </>
                    ) : messages.length === 0 ? (
                        <div className="py-8 text-center text-sm text-brand-400">No messages found.</div>
                    ) : (
                        messages.map((msg) => <MessageBubble key={msg.id} message={msg} />)
                    )}
                    <div ref={bottomRef} />
                </div>
            </div>

            {/* Footer hint */}
            <div className="border-t border-brand-100 bg-white px-4 py-3 text-center text-xs text-brand-500 font-medium">
                Read-only view — {messages.length} message{messages.length !== 1 ? 's' : ''}
            </div>
        </div>
    );
}

export default ChatViewer;
