import { Leaf } from 'lucide-react';

function ImpactCard({ summary }) {
  if (!summary) return null;

  const title = summary.title ?? 'Impact summary';
  const bullets = Array.isArray(summary.bullets) ? summary.bullets : null;
  const text =
    summary.text ??
    summary.description ??
    (typeof summary === 'string' ? summary : null);

  return (
    <div className="rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 p-6 shadow-md text-white transition-all hover:shadow-lg hover:-translate-y-1">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-white/20 rounded-lg shrink-0">
          <Leaf size={20} className="text-white" />
        </div>
        <h3 className="text-lg font-bold">{title}</h3>
      </div>

      {text && <div className="text-sm text-white/90 leading-relaxed mb-4">{text}</div>}

      {bullets && bullets.length > 0 && (
        <ul className="space-y-2">
          {bullets.map((b, i) => (
            <li key={`${b}-${i}`} className="flex items-start gap-2 text-sm text-white/90">
              <span className="shrink-0 mt-1 h-1.5 w-1.5 rounded-full bg-white/60" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ImpactCard;
