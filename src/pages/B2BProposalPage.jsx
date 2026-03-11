import { useMemo, useState } from 'react';
import ProposalForm from '../components/ProposalForm.jsx';
import ProposalTable from '../components/ProposalTable.jsx';
import BudgetBreakdown from '../components/BudgetBreakdown.jsx';
import ImpactCard from '../components/ImpactCard.jsx';
import { SectionHeader } from '../components/ui/SectionHeader.jsx';
import { Card } from '../components/ui/Card.jsx';
import { CardSkeleton } from '../components/ui/Skeletons.jsx';
import { StatCard } from '../components/ui/StatCard.jsx';
import { ErrorAlert } from '../components/ui/ErrorAlert.jsx';
import { useGenerateProposal } from '../hooks/useGenerateProposal';
import { getErrorMessage } from '../utils/getErrorMessage';
import { useToastStore } from '../store/useToastStore';

function formatMoney(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  return n.toLocaleString(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

function B2BProposalPage() {
  const toast = useToastStore((s) => s.push);

  const [values, setValues] = useState({
    clientType: 'Cafe',
    budget: '',
    priorityFocus: 'Sustainable packaging'
  });

  const [proposal, setProposal] = useState(null);
  const proposalMutation = useGenerateProposal();

  const payload = useMemo(
    () => ({
      clientType: values.clientType,
      budget: Number(values.budget),
      priorityFocus: values.priorityFocus
    }),
    [values.clientType, values.budget, values.priorityFocus]
  );

  async function onGenerate() {
    try {
      setProposal(null);
      const data = await proposalMutation.mutateAsync(payload);

      if (!data || typeof data !== 'object' || Object.keys(data).length === 0) {
        throw new Error("Invalid proposal response received from the server.");
      }

      const totalCost = data.estimated_total_cost ?? data.estimatedTotalCost ?? 0;
      if (payload.budget > 0 && totalCost > payload.budget) {
        toast({
          type: 'warning',
          title: 'Budget exceeded',
          message: `The generated proposal exceeds your budget by ${formatMoney(totalCost - payload.budget)}.`
        });
      }

      setProposal(data);
    } catch (e) {
      toast({
        type: 'error',
        title: 'Generation failed',
        message: getErrorMessage(e, 'Unable to generate proposal.')
      });
    }
  }

  const productMix = proposal?.productMix ?? proposal?.product_mix ?? proposal?.items ?? [];
  const budgetBreakdown = proposal?.budgetAllocation ?? proposal?.budget_allocation ?? proposal?.allocation ?? null;
  const estimatedTotal =
    proposal?.estimatedTotalCost ?? proposal?.estimated_total_cost ?? proposal?.totalCost ?? proposal?.total_cost;
  const impactSummary = proposal?.impactSummary ?? proposal?.impact_summary ?? proposal?.impact ?? null;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeader
          title="B2B Proposal Generator"
          description="Generate sustainable procurement proposals tailored for business clients."
          className="mb-0"
        />
        <div className="text-xs text-brand-500 font-medium">
          Endpoint:{' '}
          <span className="font-mono bg-brand-50 px-1.5 py-0.5 rounded border border-brand-100 text-brand-800">
            POST /ai/proposal
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left: Proposal Form Card */}
        <div className="flex flex-col gap-4">
          <Card className="relative overflow-hidden flex flex-col gap-6">
            <div className="pointer-events-none absolute inset-x-0 -top-24 h-40 bg-gradient-to-br from-brand-400/15 via-indigo-500/10 to-transparent opacity-80" />
            <div className="relative">
              <h3 className="text-lg font-semibold text-brand-900">Proposal inputs</h3>
              <p className="mt-1 text-sm text-brand-500 max-w-md">
                Capture client profile, budget, and sustainability focus to generate a commerce-ready procurement
                proposal.
              </p>
            </div>

            <ProposalForm
              values={values}
              onChange={(patch) => setValues((v) => ({ ...v, ...patch }))}
              onGenerate={onGenerate}
              isGenerating={proposalMutation.isPending}
            />
          </Card>

          {proposalMutation.isError && (
            <ErrorAlert
              title="Failed to generate proposal"
              message={getErrorMessage(proposalMutation.error, 'An unexpected error occurred.')}
              onRetry={onGenerate}
            />
          )}
        </div>

        {/* Right: Proposal Preview Dashboard */}
        <div className="flex flex-col gap-6">
          {proposalMutation.isPending ? (
            <div className="flex flex-col gap-6">
              <CardSkeleton />
              <CardSkeleton />
            </div>
          ) : proposal ? (
            <div className="flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-500">
              {/* Header stats */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <StatCard
                  title="Client type"
                  value={values.clientType}
                  description="Target segment"
                />
                <StatCard
                  title="Budget"
                  value={formatMoney(payload.budget)}
                  description="Input budget"
                />
                <StatCard
                  title="Estimated total"
                  value={formatMoney(estimatedTotal)}
                  description={
                    payload.budget > 0 && estimatedTotal > payload.budget
                      ? 'Exceeds budget'
                      : 'Within budget'
                  }
                  trend={payload.budget > 0 && estimatedTotal > payload.budget ? 'up' : undefined}
                />
              </div>

              {/* Product Mix Table */}
              <Card className="flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-brand-900">Product mix</h3>
                    <p className="mt-1 text-sm text-brand-500">
                      Suggested items with quantities and estimated unit prices.
                    </p>
                  </div>
                  <div className="text-sm font-medium text-brand-800 text-right">
                    Estimated total
                    <br />
                    <span className="text-brand-900 font-bold text-base">
                      {formatMoney(estimatedTotal)}
                    </span>
                  </div>
                </div>

                <div className="mt-2 text-brand-900">
                  <ProposalTable items={productMix} />
                </div>
              </Card>

              {/* Budget Allocation Card */}
              <BudgetBreakdown breakdown={budgetBreakdown} budget={values.budget} />

              {/* Impact Summary Card */}
              <ImpactCard
                summary={
                  impactSummary ||
                  (typeof proposal?.impactSummaryText === 'string'
                    ? { title: 'Impact summary', text: proposal.impactSummaryText }
                    : null)
                }
              />

              {/* Raw JSON / Technical Details */}
              <div className="rounded-xl border border-brand-100 bg-card p-4">
                <div className="mb-2 text-xs font-semibold text-brand-500 uppercase tracking-wider">
                  Raw output
                </div>
                <pre className="max-h-64 overflow-x-auto overflow-y-auto rounded-lg bg-brand-50/70 p-3 text-xs leading-relaxed text-brand-800">
                  {JSON.stringify(proposal, null, 2)}
                </pre>
              </div>
            </div>
          ) : (
            <Card className="flex flex-col items-center justify-center text-center py-12 border-dashed bg-gradient-to-b from-white via-white to-brand-50/60">
              <div className="text-sm font-semibold text-brand-800">No proposal yet</div>
              <p className="mt-2 text-sm text-brand-500 max-w-xs">
                Choose inputs and click <span className="font-medium text-brand-900">Generate Proposal</span> to see a
                procurement-ready recommendation.
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

export default B2BProposalPage;
