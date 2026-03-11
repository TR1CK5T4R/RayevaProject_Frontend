import { useEffect, useState, useMemo } from 'react';
import { fetchConversations } from '../services/supportService';
import { fetchAILogs } from '../services/logService';
import { StatCard } from '../components/ui/StatCard';
import { Card } from '../components/ui/Card';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';
import { Package, FileText, MessageSquare, AlertTriangle, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend
} from 'recharts';

function DashboardPage() {
    const navigate = useNavigate();
    const [logs, setLogs] = useState([]);
    const [conversations, setConversations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([fetchAILogs(), fetchConversations()])
            .then(([logsData, conversationsData]) => {
                setLogs(logsData);
                setConversations(conversationsData);
                setLoading(false);
            })
            .catch((err) => {
                console.error('Failed to load dashboard data', err);
                setLoading(false);
            });
    }, []);

    // Calculate Metrics
    const totalProductsProcessed = useMemo(
        () => logs.filter((log) => log.module === 'Category Generator').length,
        [logs]
    );
    const totalProposalsGenerated = useMemo(
        () => logs.filter((log) => log.module === 'Proposal Generator').length,
        [logs]
    );
    const totalConversations = conversations.length;
    const escalatedIssues = useMemo(
        () => conversations.filter((c) => c.escalated).length,
        [conversations]
    );

    // Prepare Chart Data
    const moduleUsageData = useMemo(() => {
        const counts = {};
        logs.forEach((log) => {
            counts[log.module] = (counts[log.module] || 0) + 1;
        });
        return Object.keys(counts).map((module) => ({
            name: module,
            count: counts[module],
        }));
    }, [logs]);

    const supportQueryData = useMemo(() => {
        const counts = {};
        conversations.forEach((c) => {
            counts[c.intent] = (counts[c.intent] || 0) + 1;
        });
        return Object.keys(counts).map((intent) => ({
            name: intent,
            value: counts[intent],
        }));
    }, [conversations]);

    const COLORS = ['#2E7D32', '#4CAF50', '#81C784', '#A5D6A7', '#C8E6C9'];
    const tooltipStyle = { backgroundColor: '#FFFFFF', borderColor: '#E5E7EB', borderRadius: '8px', color: '#1B1B1B' };

    return (
        <div className="flex flex-col gap-8">
            {/* Hero */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-400 via-brand-500 to-indigo-500 px-6 py-8 sm:px-8 sm:py-10 text-white shadow-xl">
                <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top_left,rgba(248,250,252,0.45),transparent_55%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.45),transparent_55%)]" />
                <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="max-w-xl space-y-3">
                        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
                            <Sparkles size={14} className="text-amber-300" />
                            <span className="uppercase tracking-wide text-white/80">
                                AI Tools for Sustainable Commerce
                            </span>
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            Orchestrate your sustainable commerce AI in one place.
                        </h1>
                        <p className="text-sm sm:text-base text-white/85 max-w-lg">
                            Automate product categorization, generate winning B2B proposals, and power intelligent
                            support — all while tracking the climate impact of every interaction.
                        </p>
                    </div>
                    <div className="flex flex-col gap-3 sm:items-end sm:text-right">
                        <div className="flex flex-col gap-3 sm:flex-row sm:gap-2">
                            <Button
                                variant="primary"
                                className="min-w-[180px]"
                                onClick={() => navigate('/ai-categories')}
                            >
                                Generate Product Metadata
                            </Button>
                            <Button
                                variant="secondary"
                                className="min-w-[160px] bg-white/10 text-white border-white/40 hover:border-white hover:bg-white/15"
                                onClick={() => navigate('/b2b-proposals')}
                            >
                                Create Proposal
                            </Button>
                        </div>
                        <p className="text-xs text-white/70">
                            Real-time metrics from category, proposal, and support modules.
                        </p>
                    </div>
                </div>
            </div>

            {loading && (
                <div className="flex h-[220px] items-center justify-center rounded-2xl border border-brand-100 bg-card shadow-sm">
                    <div className="flex flex-col items-center gap-3 text-brand-500">
                        <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-100 border-t-brand-500" />
                        <span className="text-sm font-medium">Loading metrics...</span>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Products Processed"
                    value={totalProductsProcessed}
                    icon={Package}
                    description="Category generator calls"
                />
                <StatCard
                    title="AI Proposals Generated"
                    value={totalProposalsGenerated}
                    icon={FileText}
                    description="Procurement-ready proposals"
                />
                <StatCard
                    title="Support Conversations"
                    value={totalConversations}
                    icon={MessageSquare}
                    description="Handled by support bot"
                />
                <StatCard
                    title="Escalated Issues"
                    value={escalatedIssues}
                    icon={AlertTriangle}
                    trend={escalatedIssues > 0 ? 'up' : null}
                    description={escalatedIssues > 0 ? 'Requires human follow-up' : 'All clear'}
                />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Module Usage Chart */}
                <Card className="flex h-[400px] flex-col p-5 bg-gradient-to-b from-white via-white to-brand-50/60">
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <h2 className="text-sm font-semibold text-brand-900">AI Module Usage</h2>
                        <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-medium text-brand-600">
                            Last 24 hours
                        </span>
                    </div>
                    <div className="min-h-0 flex-1">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={moduleUsageData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                                <XAxis dataKey="name" stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                                <Tooltip
                                    cursor={{ fill: '#F6F9F7' }}
                                    contentStyle={tooltipStyle}
                                    itemStyle={{ color: '#1B1B1B' }}
                                />
                                <Bar dataKey="count" fill="#4CAF50" radius={[4, 4, 0, 0]}>
                                    {moduleUsageData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* Support Query Distribution Chart */}
                <Card className="flex h-[400px] flex-col p-5 bg-gradient-to-b from-white via-white to-indigo-50/40">
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <h2 className="text-sm font-semibold text-brand-900">Support Query Distribution</h2>
                        <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-600">
                            By intent
                        </span>
                    </div>
                    <div className="min-h-0 flex-1">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={supportQueryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={80}
                                    outerRadius={120}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {supportQueryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={tooltipStyle}
                                    itemStyle={{ color: '#1B1B1B' }}
                                />
                                <Legend verticalAlign="bottom" height={36} iconType="circle" />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>
        </div>
    );
}

export default DashboardPage;
