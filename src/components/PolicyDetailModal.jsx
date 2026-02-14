import React from 'react';
import Modal from './Modal';
import { FileText, Calendar, DollarSign, Shield, Building, Hash, Download, CheckCircle } from 'lucide-react';

const PolicyDetailModal = ({ isOpen, onClose, policy }) => {
    if (!policy) return null;

    const isActive = policy.status === 'Active';

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Policy: ${policy.type}`} size="lg">
            <div className="flex flex-col gap-6">
                {/* Status Banner */}
                <div className="insight-detail-banner" style={{
                    backgroundColor: isActive ? '#D1FAE5' : '#FEF3C7',
                    borderLeft: `4px solid ${isActive ? '#10B981' : '#F59E0B'}`
                }}>
                    <div className="flex items-center gap-3">
                        <Shield size={24} style={{ color: isActive ? '#10B981' : '#F59E0B' }} />
                        <div>
                            <p className="font-bold text-primary">{policy.type}</p>
                            <p className="text-sm text-muted">{policy.carrier} • Policy #{policy.policyNumber}</p>
                        </div>
                        <span className={`chip ${isActive ? 'active' : 'pending'}`} style={{ marginLeft: 'auto' }}>
                            {policy.status}
                        </span>
                    </div>
                </div>

                {/* Detail Grid */}
                <div className="insight-detail-grid">
                    <div className="detail-card">
                        <div className="detail-card-header">
                            <Hash size={16} />
                            <span>Policy Number</span>
                        </div>
                        <p className="detail-card-value">{policy.policyNumber}</p>
                    </div>
                    <div className="detail-card">
                        <div className="detail-card-header">
                            <Building size={16} />
                            <span>Carrier</span>
                        </div>
                        <p className="detail-card-value">{policy.carrier}</p>
                    </div>
                    <div className="detail-card">
                        <div className="detail-card-header">
                            <DollarSign size={16} />
                            <span>Annual Premium</span>
                        </div>
                        <p className="detail-card-value">{policy.premium}</p>
                    </div>
                    <div className="detail-card">
                        <div className="detail-card-header">
                            <Shield size={16} />
                            <span>Coverage Limit</span>
                        </div>
                        <p className="detail-card-value">$1,000,000</p>
                        <p className="text-xs text-muted">Per occurrence</p>
                    </div>
                    <div className="detail-card">
                        <div className="detail-card-header">
                            <Calendar size={16} />
                            <span>Effective Date</span>
                        </div>
                        <p className="detail-card-value">{policy.effectiveDate}</p>
                    </div>
                    <div className="detail-card">
                        <div className="detail-card-header">
                            <Calendar size={16} />
                            <span>Expiry Date</span>
                        </div>
                        <p className="detail-card-value" style={{ color: isActive ? 'inherit' : '#F59E0B' }}>{policy.expiryDate}</p>
                    </div>
                </div>

                {/* Coverage Summary */}
                <div className="recommendation-box">
                    <h4 className="font-semibold text-sm text-primary mb-2">Coverage Summary</h4>
                    <ul className="renewal-options-list">
                        <li>Per Occurrence Limit: $1,000,000</li>
                        <li>General Aggregate: $2,000,000</li>
                        <li>Deductible: $5,000</li>
                        <li>Territory: United States & Canada</li>
                    </ul>
                </div>

                <div className="form-actions">
                    <button className="btn btn-secondary" onClick={onClose}>Close</button>
                    <button className="btn btn-primary" onClick={() => {
                        // Generate a mock COI PDF-like text download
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
                            `Territory:             United States & Canada`,
                            '',
                            '-'.repeat(60),
                            '',
                            'This certificate is issued as a matter of information only',
                            'and confers no rights upon the certificate holder.',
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
                        onClose();
                    }}>
                        <Download size={16} />
                        Download COI
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default PolicyDetailModal;
