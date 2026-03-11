function formatTime(iso) {
    try {
        return new Date(iso).toLocaleTimeString(undefined, {
            hour: '2-digit',
            minute: '2-digit',
        });
    } catch {
        return '';
    }
}

function MessageBubble({ message }) {
    const isUser = message.role === 'user';

    return (
        <div className={`flex w-full gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
            {/* Avatar */}
            {!isUser && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-600 text-[10px] font-bold text-white shadow-sm mt-1">
                    BOT
                </div>
            )}

            <div className={`flex max-w-[75%] flex-col gap-1 ${isUser ? 'items-end' : 'items-start'}`}>
                <div
                    className={`px-4 py-2.5 text-sm leading-relaxed shadow-sm ${isUser
                            ? 'rounded-2xl rounded-tr-sm bg-brand-600 text-white'
                            : 'rounded-2xl rounded-tl-sm bg-white text-brand-900 border border-brand-100'
                        }`}
                >
                    {message.text}
                </div>
                <span className="px-1 text-[10px] font-medium text-brand-400">{formatTime(message.timestamp)}</span>
            </div>

            {/* User avatar placeholder */}
            {isUser && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-[10px] font-bold text-brand-700 shadow-sm mt-1">
                    USR
                </div>
            )}
        </div>
    );
}

export default MessageBubble;
