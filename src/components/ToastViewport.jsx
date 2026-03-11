import { useToastStore } from '../store/useToastStore';

function tone(type) {
  if (type === 'success') return 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200';
  if (type === 'error') return 'border-danger/40 bg-danger/10 text-danger';
  return 'border-slate-700 bg-slate-900/80 text-slate-200';
}

function ToastViewport() {
  const { toasts, dismiss } = useToastStore();

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-50 flex w-[min(420px,calc(100vw-2rem))] flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto rounded-xl border px-4 py-3 shadow-lg shadow-slate-900/40 backdrop-blur ${tone(
            t.type
          )}`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              {t.title && <div className="text-sm font-semibold">{t.title}</div>}
              {t.message && <div className="mt-0.5 text-xs opacity-90">{t.message}</div>}
            </div>
            <button
              type="button"
              className="rounded-md border border-white/10 px-2 py-1 text-[11px] opacity-80 hover:opacity-100"
              onClick={() => dismiss(t.id)}
              aria-label="Dismiss notification"
            >
              Close
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ToastViewport;

