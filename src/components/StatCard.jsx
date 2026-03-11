function StatCard({ label, value, badge, trend }) {
  return (
    <section className="card flex flex-col gap-2">
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>{label}</span>
        {badge && (
          <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
            {badge}
          </span>
        )}
      </div>
      <div className="flex items-baseline justify-between">
        <div className="text-2xl font-semibold tracking-tight text-slate-50">{value}</div>
        {trend && <div className="text-xs text-emerald-400">{trend}</div>}
      </div>
    </section>
  );
}

export default StatCard;

