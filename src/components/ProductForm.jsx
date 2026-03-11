import { Card } from './ui/Card';
import { InputField, TextareaField } from './ui/FormFields';
import { Button } from './ui/Button';

function ProductForm({
  values,
  onChange,
  onGenerate,
  onSave,
  canSave,
  isGenerating,
  isSaving
}) {
  return (
    <Card className="flex flex-col gap-6">
      <div>
        <h3 className="text-lg font-semibold text-brand-900">Product details</h3>
        <p className="mt-1 text-sm text-brand-500">
          Enter product context so AI can generate consistent categories, tags, and sustainability filters.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <InputField
          label="Product Name"
          value={values.productName}
          onChange={(e) => onChange({ productName: e.target.value })}
          placeholder="e.g., Bamboo Fiber Toothbrush"
        />

        <TextareaField
          label="Product Description"
          value={values.productDescription}
          onChange={(e) => onChange({ productDescription: e.target.value })}
          placeholder="Describe materials, use-cases, packaging, certifications, and any sustainability claims."
          rows={6}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          variant="primary"
          onClick={onGenerate}
          disabled={isGenerating || !values.productName || !values.productDescription}
          className="flex-1 sm:flex-none"
        >
          {isGenerating ? 'Generating…' : 'Generate AI Metadata'}
        </Button>

        <Button
          variant="secondary"
          onClick={onSave}
          disabled={isSaving || !canSave}
          className="flex-1 sm:flex-none"
        >
          {isSaving ? 'Saving…' : 'Save to Database'}
        </Button>
      </div>
    </Card>
  );
}

export default ProductForm;
