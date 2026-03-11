import { useMemo, useState } from 'react';
import ProductForm from '../components/ProductForm.jsx';
import ResultCard from '../components/ResultCard.jsx';
import { SectionHeader } from '../components/ui/SectionHeader.jsx';
import { Card } from '../components/ui/Card.jsx';
import { CardSkeleton } from '../components/ui/Skeletons.jsx';
import { ErrorAlert } from '../components/ui/ErrorAlert.jsx';
import { useGenerateCategoryMetadata } from '../hooks/useGenerateCategoryMetadata';
import { useSaveCategoryMetadata } from '../hooks/useSaveCategoryMetadata';
import { getErrorMessage } from '../utils/getErrorMessage';
import { useToastStore } from '../store/useToastStore';

function ProductCategoryPage() {
  const toast = useToastStore((s) => s.push);

  const [values, setValues] = useState({
    productName: '',
    productDescription: ''
  });

  const [result, setResult] = useState(null);
  const generateMutation = useGenerateCategoryMetadata();
  const saveMutation = useSaveCategoryMetadata();

  const canSave = Boolean(values.productName && values.productDescription && result && !saveMutation.isPending);

  const requestPayload = useMemo(
    () => ({
      productName: values.productName,
      productDescription: values.productDescription
    }),
    [values.productName, values.productDescription]
  );

  async function onGenerate() {
    try {
      setResult(null); // Clear previous result
      const data = await generateMutation.mutateAsync(requestPayload);

      if (!data || typeof data !== 'object' || Object.keys(data).length === 0) {
        throw new Error("Invalid response received from the server.");
      }
      setResult(data);
    } catch (e) {
      toast({
        type: 'error',
        title: 'Generation failed',
        message: getErrorMessage(e, 'Unable to generate AI metadata.')
      });
    }
  }

  async function onSave() {
    try {
      await saveMutation.mutateAsync({
        ...requestPayload,
        aiMetadata: result
      });
      toast({
        type: 'success',
        title: 'Saved',
        message: 'AI metadata has been saved to the database.'
      });
      setResult(null);
      setValues({ productName: '', productDescription: '' });
    } catch (e) {
      toast({
        type: 'error',
        title: 'Save failed',
        message: getErrorMessage(e, 'Unable to save AI metadata.')
      });
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeader
          title="Product AI Category Generator"
          description="Turn raw product descriptions into commerce-ready categories, tags, and sustainability filters."
          className="mb-0"
        />
        <div className="text-xs text-brand-500 font-medium">
          Endpoint:{' '}
          <span className="font-mono bg-brand-50 px-1.5 py-0.5 rounded border border-brand-100 text-brand-800">
            POST /ai/category
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
        {/* Left: Product Input Workflow */}
        <div className="flex flex-col gap-4">
          <Card className="relative overflow-hidden flex flex-col gap-6">
            <div className="pointer-events-none absolute inset-x-0 -top-24 h-40 bg-gradient-to-br from-brand-400/15 via-indigo-500/10 to-transparent opacity-80" />
            <div className="relative">
              <h3 className="text-lg font-semibold text-brand-900">Product input</h3>
              <p className="mt-1 text-sm text-brand-500 max-w-md">
                Describe the item as a shopper or merchandiser would. The AI will infer rich metadata for your catalog.
              </p>
            </div>

            <ProductForm
              values={values}
              onChange={(patch) => setValues((v) => ({ ...v, ...patch }))}
              onGenerate={onGenerate}
              onSave={onSave}
              canSave={canSave}
              isGenerating={generateMutation.isPending}
              isSaving={saveMutation.isPending}
            />
          </Card>

          {generateMutation.isError && (
            <ErrorAlert
              title="Generation failed"
              message={getErrorMessage(generateMutation.error, 'Failed to generate AI metadata.')}
              onRetry={onGenerate}
            />
          )}
        </div>

        {/* Right: Animated AI Result Display */}
        <div className="flex flex-col gap-4">
          {generateMutation.isPending ? (
            <CardSkeleton />
          ) : result ? (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <ResultCard result={result} />
            </div>
          ) : (
            <Card className="flex flex-col items-center justify-center text-center py-12 border-dashed bg-gradient-to-b from-white via-white to-brand-50/60">
              <div className="inline-flex items-center justify-center rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600">
                Commerce workflow
              </div>
              <div className="mt-3 text-sm font-semibold text-brand-800">No AI metadata yet</div>
              <p className="mt-2 text-sm text-brand-500 max-w-xs">
                Start by adding product name and description, then run{' '}
                <span className="font-medium text-brand-900">Generate AI Metadata</span> to preview categories, tags,
                and sustainability filters.
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductCategoryPage;
