function TagList({ tags = [] }) {
  if (!tags.length) {
    return <div className="text-xs text-slate-400">No tags.</div>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900 px-2 py-0.5 text-[11px] font-medium text-slate-200"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

export default TagList;

