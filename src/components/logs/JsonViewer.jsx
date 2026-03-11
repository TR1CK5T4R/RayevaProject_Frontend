import { useState } from 'react';

// Lightweight JSON token syntax highlighter
const TOKEN_RE = /("(?:\\.|[^"\\])*"(?:\s*:)?|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|true|false|null|[{}[\],])/g;

function highlight(jsonStr) {
    const parts = [];
    let lastIndex = 0;
    let match;
    TOKEN_RE.lastIndex = 0;

    while ((match = TOKEN_RE.exec(jsonStr)) !== null) {
        if (match.index > lastIndex) {
            parts.push(
                <span key={`ws-${lastIndex}`}>{jsonStr.slice(lastIndex, match.index)}</span>
            );
        }

        const token = match[0];
        let cls = '';
        if (token.endsWith(':')) {
            cls = 'text-brand-600 font-medium'; // key
        } else if (token.startsWith('"')) {
            cls = 'text-green-600'; // string value
        } else if (token === 'true' || token === 'false') {
            cls = 'text-blue-600 font-medium';
        } else if (token === 'null') {
            cls = 'text-red-500 font-medium';
        } else if (!isNaN(Number(token))) {
            cls = 'text-amber-600';
        } else {
            cls = 'text-brand-400'; // punctuation
        }

        parts.push(
            <span key={match.index} className={cls}>{token}</span>
        );
        lastIndex = match.index + token.length;
    }

    if (lastIndex < jsonStr.length) {
        parts.push(<span key="tail">{jsonStr.slice(lastIndex)}</span>);
    }

    return parts;
}

function JsonViewer({ label, data }) {
    const [copied, setCopied] = useState(false);
    const jsonStr = JSON.stringify(data, null, 2);

    function handleCopy() {
        navigator.clipboard.writeText(jsonStr).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        });
    }

    return (
        <div className="flex flex-col gap-2 relative group">
            <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-500">{label}</span>
            </div>

            <div className="relative">
                <pre className="max-h-80 overflow-auto rounded-xl border border-brand-100 bg-white p-4 text-xs leading-relaxed shadow-sm">
                    {data === null || data === undefined
                        ? <span className="text-brand-400 italic">null</span>
                        : highlight(jsonStr)}
                </pre>
                <button
                    onClick={handleCopy}
                    className="absolute top-3 right-3 rounded-md border border-brand-200 bg-white px-2 py-1 text-[10px] font-medium text-brand-600 transition hover:bg-brand-50 hover:border-brand-300 opacity-0 group-hover:opacity-100 focus:opacity-100 shadow-sm"
                >
                    {copied ? '✓ Copied' : 'Copy'}
                </button>
            </div>
        </div>
    );
}

export default JsonViewer;
