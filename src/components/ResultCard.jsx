import { Card } from './ui/Card';
import { TagChip } from './ui/TagChip';
import { Badge } from './ui/Badge';

function normalizeArray(value) {
  if (Array.isArray(value)) return value.filter(Boolean).map(String);
  if (!value) return [];
  return [String(value)];
}

function ResultRow({ label, children }) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-4 py-2 border-b border-brand-100 last:border-0 last:pb-0">
      <div className="text-sm font-medium text-brand-500">{label}</div>
      <div className="sm:col-span-2">{children}</div>
    </div>
  );
}

// Convert common filter string to our specific badge variants (plastic-free, recycled, compostable)
function getBadgeVariant(filterString) {
  const s = filterString.toLowerCase();
  if (s.includes('plastic-free')) return 'green';
  if (s.includes('recycled')) return 'teal';
  if (s.includes('compost')) return 'lime';
  return 'default';
}

function ResultCard({ result }) {
  if (!result) return null;

  const primaryCategory = result.primaryCategory ?? result.primary_category ?? result.category ?? '';
  const subCategory = result.subCategory ?? result.sub_category ?? result.subcategory ?? '';
  const seoTags = normalizeArray(result.seoTags ?? result.seo_tags ?? result.tags);
  const sustainabilityFilters = normalizeArray(
    result.sustainabilityFilters ?? result.sustainability_filters ?? result.filters
  );

  return (
    <Card className="flex flex-col gap-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-brand-900">Generated metadata</h3>
          <p className="mt-1 text-sm text-brand-500">
            Review the structured output before saving.
          </p>
        </div>
        <Badge variant="default" className="bg-brand-50 border border-brand-100">JSON-ready</Badge>
      </div>

      <div className="flex flex-col gap-2">
        <ResultRow label="Primary Category">
          <div className="text-sm font-semibold text-brand-900">{primaryCategory || '—'}</div>
        </ResultRow>
        <ResultRow label="Sub Category">
          <div className="text-sm font-medium text-brand-800">{subCategory || '—'}</div>
        </ResultRow>
        <ResultRow label="SEO Tags">
          {seoTags.length ? (
            <div className="flex flex-wrap gap-2">
              {seoTags.map((tag) => (
                <TagChip key={tag}>{tag}</TagChip>
              ))}
            </div>
          ) : (
            <div className="text-sm text-brand-400">No tags.</div>
          )}
        </ResultRow>
        <ResultRow label="Sustainability">
          {sustainabilityFilters.length ? (
            <div className="flex flex-wrap gap-2">
              {sustainabilityFilters.map((f) => (
                <Badge key={f} variant={getBadgeVariant(f)}>{f}</Badge>
              ))}
            </div>
          ) : (
            <div className="text-sm text-brand-400">No filters.</div>
          )}
        </ResultRow>
      </div>

      <div className="rounded-xl border border-brand-100 bg-brand-50 p-4 mt-2">
        <div className="mb-2 text-xs font-semibold text-brand-500 uppercase tracking-wider">Raw Output</div>
        <pre className="overflow-x-auto text-xs leading-relaxed text-brand-800">
          {JSON.stringify(result, null, 2)}
        </pre>
      </div>
    </Card>
  );
}

export default ResultCard;
