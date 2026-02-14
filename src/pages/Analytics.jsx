import React, { useState } from 'react';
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
} from 'recharts';
import { carrierData, lossRatioData, regionTotals } from '../data/mockData';

const regionOptions = [
    { value: 'global', label: 'Global View' },
    { value: 'na', label: 'North America' },
    { value: 'gcc', label: 'Middle East (GCC)' },
    { value: 'eu', label: 'Europe' },
];

const Analytics = () => {
    const [region, setRegion] = useState('global');

    const premiumData = lossRatioData[region] || lossRatioData.global;
    const carriers = carrierData[region] || carrierData.global;
    const totalPremium = regionTotals[region] || regionTotals.global;
    const regionLabel = regionOptions.find(r => r.value === region)?.label || 'Global View';

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-primary tracking-tight">Analytics & Insights</h1>
                    <p className="text-muted mt-1">Data-driven performance metrics for your portfolio.</p>
                </div>
                <div className="flex gap-2">
                    <select
                        className="settings-select"
                        value={region}
                        onChange={(e) => setRegion(e.target.value)}
                    >
                        {regionOptions.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Region Indicator */}
            <div className="region-indicator">
                <span className="region-dot"></span>
                Showing data for: <strong>{regionLabel}</strong>
            </div>

            {/* Charts Grid */}
            <div className="analytics-grid">
                {/* Premium Distribution */}
                <div className="card chart-card">
                    <h3 className="font-bold text-lg text-primary mb-2">Premium Distribution by Line</h3>
                    <p className="text-xs text-muted mb-6">Breakdown of total written premium across active policies.</p>

                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={premiumData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={80}
                                    outerRadius={110}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                    animationBegin={0}
                                    animationDuration={600}
                                >
                                    {premiumData.map((entry, index) => (
                                        <Cell key={`cell-${region}-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    formatter={(value) => `$${value.toLocaleString()}`}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                                    itemStyle={{ color: '#002B49', fontWeight: 600 }}
                                />
                                <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle">
                                    <tspan x="50%" dy="-10" fontSize="24" fontWeight="bold" fill="#002B49">{totalPremium}</tspan>
                                    <tspan x="50%" dy="20" fontSize="12" fill="#6B7280">Total Premium</tspan>
                                </text>
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="legend-container">
                        {premiumData.map((entry, index) => (
                            <div key={index} className="legend-item">
                                <div className="legend-dot" style={{ backgroundColor: entry.color }}></div>
                                <span className="legend-text">{entry.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Carrier Performance */}
                <div className="card chart-card">
                    <h3 className="font-bold text-lg text-primary mb-2">Top Carriers (GWP)</h3>
                    <p className="text-xs text-muted mb-6">Volume placed with strategic carrier partners (in Millions).</p>

                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                layout="vertical"
                                data={carriers}
                                margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#E5E7EB" />
                                <XAxis type="number" hide />
                                <YAxis
                                    type="category"
                                    dataKey="name"
                                    width={70}
                                    tick={{ fontSize: 11, fill: '#4B5563', fontWeight: 500 }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <Tooltip
                                    formatter={(value) => `$${value}M`}
                                    cursor={{ fill: '#F3F4F6', radius: 4 }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Bar
                                    dataKey="value"
                                    fill="#002B49"
                                    radius={[0, 4, 4, 0]}
                                    barSize={24}
                                    background={{ fill: '#F9FAFB', radius: [0, 4, 4, 0] }}
                                    animationBegin={0}
                                    animationDuration={600}
                                >
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Analytics;
