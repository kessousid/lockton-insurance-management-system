import React, { useState, useEffect } from 'react';
import { FileText, Download, ChevronRight, Search, Filter, Clock, Send } from 'lucide-react';
import { clientPolicies, activeClaims } from '../data/mockData';
import { useQuotes } from '../context/QuoteContext';
import ClaimDetailModal from '../components/ClaimDetailModal';
import PolicyDetailModal from '../components/PolicyDetailModal';

const ClientPortal = ({ initialTab = 'policies' }) => {
    const [activeTab, setActiveTab] = useState(initialTab);
    const { quotes } = useQuotes();
    const [selectedClaim, setSelectedClaim] = useState(null);
    const [selectedPolicy, setSelectedPolicy] = useState(null);

    useEffect(() => {
        setActiveTab(initialTab);
    }, [initialTab]);

    const handleDownloadCOI = (policy) => {
        const coiContent = [
            '='.repeat(60),
            '        CERTIFICATE OF INSURANCE (COI)',
            '='.repeat(60),
            '',
            `Certificate Holder:    John Doe`,
            `Date Issued:           ${new Date().toISOString().split('T')[0]}`,
            '',
            '-'.repeat(60),
            'POLICY INFORMATION',
            '-'.repeat(60),
            `Policy Number:         ${policy.policyNumber}`,
            `Policy Type:           ${policy.type}`,
            `Carrier:               ${policy.carrier}`,
            `Status:                ${policy.status}`,
            '',
            `Effective Date:        ${policy.effectiveDate}`,
            `Expiration Date:       ${policy.expiryDate}`,
            '',
            '-'.repeat(60),
            'COVERAGE DETAILS',
            '-'.repeat(60),
            `Annual Premium:        ${policy.premium}`,
            `Per Occurrence:        $1,000,000`,
            `General Aggregate:     $2,000,000`,
            `Deductible:            $5,000`,
            '',
            '='.repeat(60),
            '        LOCKTON INSURANCE MANAGEMENT SYSTEM',
            '='.repeat(60),
        ].join('\n');
        const blob = new Blob([coiContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `COI_${policy.policyNumber}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-primary tracking-tight">Client Portal</h1>
                    <p className="text-muted mt-1">Manage your policies, claims, and quotes in one place.</p>
                </div>
                <div className="tab-group">
                    <button
                        onClick={() => setActiveTab('policies')}
                        className={`tab-btn ${activeTab === 'policies' ? 'active' : ''}`}
                    >
                        My Policies
                    </button>
                    <button
                        onClick={() => setActiveTab('claims')}
                        className={`tab-btn ${activeTab === 'claims' ? 'active' : ''}`}
                    >
                        Active Claims
                    </button>
                    <button
                        onClick={() => setActiveTab('quotes')}
                        className={`tab-btn ${activeTab === 'quotes' ? 'active' : ''}`}
                    >
                        Quotes
                        {quotes.length > 0 && (
                            <span className="tab-badge">{quotes.length}</span>
                        )}
                    </button>
                </div>
            </div>

            {activeTab === 'policies' && (
                <div className="flex flex-col gap-6">
                    <div className="flex gap-4">
                        <div className="search-container">
                            <Search className="search-icon" size={18} />
                            <input
                                type="text"
                                placeholder="Search policies by number, type, or carrier..."
                                className="search-input"
                            />
                        </div>
                        <button className="filter-btn">
                            <Filter size={18} />
                            Filters
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {clientPolicies.map((policy) => (
                            <div key={policy.id} className="card hover:shadow-lg transition-all border border-gray-200">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="p-3 bg-blue-50 text-primary rounded-xl">
                                        <FileText size={24} />
                                    </div>
                                    <span className={`chip ${policy.status === 'Active' ? 'active' : 'pending'}`}>
                                        {policy.status}
                                    </span>
                                </div>
                                <h3 className="font-bold text-lg text-primary mb-1">{policy.type}</h3>
                                <p className="text-sm text-muted mb-4">{policy.carrier} • {policy.policyNumber}</p>

                                <div className="space-y-3 border-t border-gray-100 pt-4">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted">Premium</span>
                                        <span className="font-semibold text-primary">{policy.premium}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted">Expires</span>
                                        <span className="font-semibold text-primary">{policy.expiryDate}</span>
                                    </div>
                                </div>

                                <div className="mt-6 flex gap-3">
                                    <button
                                        className="flex-1 btn btn-secondary bg-gray-50 border-transparent hover:bg-gray-100 text-primary text-xs h-9"
                                        onClick={() => setSelectedPolicy(policy)}
                                    >
                                        View Details
                                    </button>
                                    <button
                                        className="flex-1 btn btn-primary text-xs shadow-none h-9 gap-2"
                                        onClick={() => handleDownloadCOI(policy)}
                                    >
                                        <Download size={14} />
                                        Download COI
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'claims' && (
                <div className="card overflow-hidden p-0 border border-gray-200 shadow-sm">
                    <div className="table-container">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Claim ID</th>
                                    <th>Policy Type</th>
                                    <th>Date of Loss</th>
                                    <th>Status</th>
                                    <th>Amount</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {activeClaims.map((claim) => (
                                    <tr
                                        key={claim.id}
                                        className="table-row-clickable"
                                        onClick={() => setSelectedClaim(claim)}
                                    >
                                        <td className="font-semibold text-primary">{claim.id}</td>
                                        <td className="text-sm text-gray-700">{claim.policyType}</td>
                                        <td className="text-sm text-muted">{claim.dateOfLoss}</td>
                                        <td>
                                            <span className={`chip inline-flex items-center gap-1 ${claim.status === 'Approved' ? 'approved' :
                                                claim.status === 'Under Review' ? 'review' : 'gray'
                                                }`}>
                                                <span className={`status-dot ${claim.status === 'Approved' ? 'bg-green-500' :
                                                    claim.status === 'Under Review' ? 'bg-blue-600' : 'bg-gray-500'
                                                    }`}></span>
                                                {claim.status}
                                            </span>
                                        </td>
                                        <td className="text-sm font-semibold text-gray-900">{claim.amount}</td>
                                        <td className="text-right">
                                            <span className="text-gray-400 hover:text-primary transition-colors">
                                                <ChevronRight size={20} />
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {activeTab === 'quotes' && (
                <div className="flex flex-col gap-6">
                    {quotes.length === 0 ? (
                        <div className="card empty-state">
                            <Send size={48} className="text-muted" style={{ opacity: 0.3 }} />
                            <h3 className="font-bold text-lg text-primary">No Quotes Yet</h3>
                            <p className="text-sm text-muted">Submit a new quote from the Dashboard using the "New Quote" button.</p>
                        </div>
                    ) : (
                        <div className="card overflow-hidden p-0 border border-gray-200 shadow-sm">
                            <div className="table-container">
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>Quote ID</th>
                                            <th>Client</th>
                                            <th>Line of Business</th>
                                            <th>Coverage</th>
                                            <th>Effective Date</th>
                                            <th>Status</th>
                                            <th>Submitted</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {quotes.map((quote) => (
                                            <tr key={quote.id} className="table-row-clickable">
                                                <td className="font-semibold text-primary">{quote.id}</td>
                                                <td className="text-sm">{quote.clientName}</td>
                                                <td className="text-sm">{quote.lineOfBusinessLabel}</td>
                                                <td className="text-sm font-semibold">{quote.coverageAmount}</td>
                                                <td className="text-sm text-muted">{quote.effectiveDate}</td>
                                                <td>
                                                    <span className="chip review">
                                                        <Clock size={12} />
                                                        {quote.status}
                                                    </span>
                                                </td>
                                                <td className="text-xs text-muted">
                                                    {quote.submittedDate}<br />{quote.submittedTime}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Modals */}
            <ClaimDetailModal
                isOpen={!!selectedClaim}
                onClose={() => setSelectedClaim(null)}
                claim={selectedClaim}
            />
            <PolicyDetailModal
                isOpen={!!selectedPolicy}
                onClose={() => setSelectedPolicy(null)}
                policy={selectedPolicy}
            />
        </div>
    );
};

export default ClientPortal;
