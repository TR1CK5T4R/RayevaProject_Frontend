import { Card } from './ui/Card';

function normalizeBreakdown(value) {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value
      .map((x) => ({
        label: x.label ?? x.category ?? x.name ?? '',
        amount: Number(x.amount ?? x.value ?? 0)
      }))
      .filter((x) => x.label);
  }
  if (typeof value === 'object') {
    return Object.entries(value).map(([label, amount]) => ({ label, amount: Number(amount) }));
  }
  return [];
}

function formatMoney(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  return n.toLocaleString(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

function BudgetBreakdown({ breakdown, budget }) {
  const rows = normalizeBreakdown(breakdown);
  const total = rows.reduce((sum, r) => sum + (Number.isFinite(r.amount) ? r.amount : 0), 0);
  const max = Math.max(...rows.map((r) => r.amount), total, Number(budget) || 0, 1);

  return (
    <Card className="flex flex-col gap-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-brand-900">Budget allocation</h3>
          <p className="mt-1 text-sm text-brand-500">A lightweight breakdown chart based on returned allocation.</p>
        </div>
        <div className="text-sm font-medium text-brand-800">
          Total allocated: <span className="text-brand-900 ml-1">{formatMoney(total)}</span>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {rows.length ? (
          rows.map((r) => {
            const pct = Math.max(0, Math.min(100, (r.amount / max) * 100));
            return (
              <div key={r.label} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-brand-800">{r.label}</span>
                  <span className="font-semibold text-brand-900">{formatMoney(r.amount)}</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-brand-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-600 transition-all duration-500 ease-out"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })
        ) : (
          <div className="rounded-xl border border-dashed border-brand-200 bg-brand-50 p-6 text-center text-sm text-brand-500">
            No budget breakdown returned.
          </div>
        )}
      </div>
    </Card>
  );
}

export default BudgetBreakdown;
