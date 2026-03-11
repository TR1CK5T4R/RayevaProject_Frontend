function FilterBadge({ label }) {
  return (
    <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-200">
      {label}
    </span>
  );
}

export default FilterBadge;

