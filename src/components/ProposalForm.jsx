import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { InputField } from './ui/FormFields';

const CLIENT_TYPES = ['Cafe', 'Restaurant', 'Office', 'Retail'];
const PRIORITIES = [
  'Sustainable packaging',
  'Plastic reduction',
  'Compostable materials',
  'Eco-friendly office supplies'
];

function ProposalForm({ values, onChange, onGenerate, isGenerating }) {
  return (
    <Card className="flex flex-col gap-6">
      <div>
        <h3 className="text-lg font-semibold text-brand-900">Proposal inputs</h3>
        <p className="mt-1 text-sm text-brand-500">
          Generate a sustainable procurement proposal tailored to client type, budget, and priority focus.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-brand-900">Client Type</label>
          <select
            value={values.clientType}
            onChange={(e) => onChange({ clientType: e.target.value })}
            className="rounded-lg border border-brand-100 bg-card px-3 py-2 text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors cursor-pointer hover:border-brand-400"
          >
            {CLIENT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <InputField
          label="Budget"
          value={values.budget}
          onChange={(e) => onChange({ budget: e.target.value })}
          type="number"
          min="0"
          step="1"
          placeholder="e.g., 5000"
        />
        <div className="text-xs text-brand-400 -mt-3">Enter a numeric budget (in your default currency).</div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-brand-900">Priority Focus</label>
          <select
            value={values.priorityFocus}
            onChange={(e) => onChange({ priorityFocus: e.target.value })}
            className="rounded-lg border border-brand-100 bg-card px-3 py-2 text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors cursor-pointer hover:border-brand-400"
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-2">
        <Button
          onClick={onGenerate}
          disabled={isGenerating || !String(values.budget).trim()}
          className="w-full sm:w-auto"
        >
          {isGenerating ? 'Generating…' : 'Generate Proposal'}
        </Button>
      </div>
    </Card>
  );
}

export default ProposalForm;
