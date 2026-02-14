import React, { useState } from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import {
    TrendingUp,
    Users,
    AlertCircle,
    ChevronRight,
    ArrowUpRight,
    Sparkles
} from 'lucide-react';
import { stats, aiInsights, revenueData } from '../data/mockData';
import NewQuoteModal from '../components/NewQuoteModal';
import InsightDetailModal from '../components/InsightDetailModal';

const BrokerDashboard = () => {
    const [showQuoteModal, setShowQuoteModal] = useState(false);
    const [selectedInsight, setSelectedInsight] = useState(null);
    const [revenuePeriod, setRevenuePeriod] = useState('6months');

    const chartData = revenueData[revenuePeriod] || revenueData['6months'];

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="dashboard-header">
                <div>
                    <h1 className="text-3xl font-bold text-primary tracking-tight">Broker Dashboard</h1>
                    <p className="text-muted mt-1">Welcome back, John. Here's your portfolio overview.</p>
                </div>
                <div className="flex gap-3">
                    <button
                        className="btn btn-secondary"
                        onClick={() => {
                            const data = JSON.stringify({ stats, revenueData }, null, 2);
                            const blob = new Blob([data], { type: 'application/json' });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = 'lockton_report.json';
                            a.click();
                            URL.revokeObjectURL(url);
                        }}
                    >
                        Export Report
                    </button>
                    <button
                        className="btn btn-primary"
                        onClick={() => setShowQuoteModal(true)}
                    >
                        <ArrowUpRight size={18} />
                        New Quote
                    </button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="kpi-grid">
                {stats.map((stat, index) => (
                    <div key={index} className="card">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-xl ${stat.colorClass}`}>
                                <stat.icon size={24} className={stat.colorClass.split(' ')[0]} />
                            </div>
                            <span className={`text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wide ${stat.isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                }`}>
                                {stat.change}
                            </span>
                        </div>
                        <div>
                            <p className="text-muted text-sm font-medium mb-1">{stat.title}</p>
                            <h3 className="text-3xl font-bold text-primary">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="dashboard-main-grid">
                {/* Chart Section */}
                <div className="card h-[420px] flex flex-col p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-lg text-primary">Revenue Trends</h3>
                        <select
                            className="settings-select"
                            value={revenuePeriod}
                            onChange={(e) => setRevenuePeriod(e.target.value)}
                        >
                            <option value="6months">Last 6 Months</option>
                            <option value="ytd">Year to Date</option>
                        </select>
                    </div>
                    <div className="flex-1 w-full min-h-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#002B49" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#002B49" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#6B7280', fontSize: 12 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#6B7280', fontSize: 12 }}
                                    tickFormatter={(value) => `$${value}M`}
                                />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#002B49"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorRevenue)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* AI Insights Panel */}
                <div className="card p-0 overflow-hidden flex flex-col h-[420px] border-gray-200">
                    <div className="p-6 bg-gradient-to-br text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4" style={{ opacity: 0.1 }}>
                            <Sparkles size={100} />
                        </div>
                        <div className="flex items-center gap-2 mb-2 relative z-10">
                            <Sparkles size={16} className="text-secondary" />
                            <span className="text-xs font-bold uppercase tracking-widest text-secondary">AI Copilot</span>
                        </div>
                        <h3 className="font-bold text-lg text-white relative z-10">Smart Insights</h3>
                        <p className="text-blue-200 text-sm mt-1 relative z-10">3 new recommendations for your portfolio</p>
                    </div>

                    <div className="flex-1 overflow-y-auto">
                        {aiInsights.map((insight) => (
                            <div
                                key={insight.id}
                                className="insight-item clickable"
                                onClick={() => setSelectedInsight(insight)}
                            >
                                <div className="insight-bar"></div>
                                <div className="flex justify-between items-start mb-2">
                                    <span className="font-semibold text-primary text-sm">{insight.client}</span>
                                    <span className={`chip ${insight.severity === 'high' ? 'bg-red-100 text-red-600' :
                                        insight.severity === 'medium' ? 'bg-amber-100 text-amber-600' :
                                            'bg-blue-100 text-blue-600'
                                        }`}>
                                        {insight.type}
                                    </span>
                                </div>
                                <p className="text-sm text-muted mb-3">{insight.message}</p>
                                <button className="insight-action-btn">
                                    {insight.action}
                                    <ChevronRight size={14} className="text-secondary" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Modals */}
            <NewQuoteModal isOpen={showQuoteModal} onClose={() => setShowQuoteModal(false)} />
            <InsightDetailModal
                isOpen={!!selectedInsight}
                onClose={() => setSelectedInsight(null)}
                insight={selectedInsight}
            />
        </div>
    );
};

export default BrokerDashboard;
