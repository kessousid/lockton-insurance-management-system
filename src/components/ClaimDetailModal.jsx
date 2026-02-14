import React from 'react';
import Modal from './Modal';
import { FileText, Calendar, DollarSign, AlertCircle, CheckCircle, Clock, User } from 'lucide-react';

const statusConfig = {
    'Under Review': { color: '#3B82F6', bg: '#DBEAFE', icon: Clock },
    'Approved': { color: '#10B981', bg: '#D1FAE5', icon: CheckCircle },
    'Denied': { color: '#EF4444', bg: '#FEE2E2', icon: AlertCircle },
};

const ClaimDetailModal = ({ isOpen, onClose, claim }) => {
    if (!claim) return null;

    const config = statusConfig[claim.status] || statusConfig['Under Review'];
    const StatusIcon = config.icon;

    // Simulated timeline per claim
    const timeline = [
        { date: claim.dateOfLoss, event: 'Date of Loss', description: claim.description, done: true },
        { date: claim.dateOfLoss, event: 'Claim Filed', description: `Claim ${claim.id} submitted for ${claim.policyType}`, done: true },
        { date: '2025-05-20', event: 'Documentation Received', description: 'All supporting documents uploaded by policyholder.', done: true },
        { date: '2025-06-01', event: 'Adjuster Assigned', description: 'Claim assigned to adjuster Sarah M. for review.', done: claim.status !== 'Under Review' || true },
        { date: claim.status === 'Approved' ? '2025-06-15' : 'Pending', event: claim.status === 'Approved' ? 'Claim Approved' : 'Final Decision', description: claim.status === 'Approved' ? `Payment of ${claim.amount} approved and processed.` : 'Awaiting final adjuster decision.', done: claim.status === 'Approved' },
    ];

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Claim ${claim.id}`} size="lg">
            <div className="flex flex-col gap-6">
                {/* Status Banner */}
                <div className="insight-detail-banner" style={{ backgroundColor: config.bg, borderLeft: `4px solid ${config.color}` }}>
                    <div className="flex items-center gap-3">
                        <StatusIcon size={24} style={{ color: config.color }} />
                        <div>
                            <p className="font-bold text-primary">{claim.policyType}</p>
                            <p className="text-sm text-muted">{claim.description}</p>
                        </div>
                    </div>
                </div>

                {/* Detail Cards */}
                <div className="insight-detail-grid">
                    <div className="detail-card">
                        <div className="detail-card-header">
                            <FileText size={16} />
                            <span>Claim ID</span>
                        </div>
                        <p className="detail-card-value">{claim.id}</p>
                    </div>
                    <div className="detail-card">
                        <div className="detail-card-header">
                            <DollarSign size={16} />
                            <span>Claim Amount</span>
                        </div>
                        <p className="detail-card-value">{claim.amount}</p>
                    </div>
                    <div className="detail-card">
                        <div className="detail-card-header">
                            <Calendar size={16} />
                            <span>Date of Loss</span>
                        </div>
                        <p className="detail-card-value">{claim.dateOfLoss}</p>
                    </div>
                    <div className="detail-card">
                        <div className="detail-card-header">
                            <AlertCircle size={16} />
                            <span>Status</span>
                        </div>
                        <span className="chip" style={{ backgroundColor: config.bg, color: config.color, fontWeight: 600 }}>
                            <StatusIcon size={14} />
                            {claim.status}
                        </span>
                    </div>
                </div>

                {/* Timeline */}
                <div>
                    <h4 className="font-semibold text-sm text-primary mb-4">Claim Timeline</h4>
                    <div className="claim-timeline">
                        {timeline.map((step, i) => (
                            <div key={i} className={`timeline-item ${step.done ? 'done' : 'pending'}`}>
                                <div className="timeline-dot-wrapper">
                                    <div className={`timeline-dot ${step.done ? 'done' : ''}`}></div>
                                    {i < timeline.length - 1 && <div className={`timeline-line ${step.done ? 'done' : ''}`}></div>}
                                </div>
                                <div className="timeline-content">
                                    <div className="flex justify-between items-start">
                                        <p className="font-semibold text-sm text-primary">{step.event}</p>
                                        <span className="text-xs text-muted">{step.date}</span>
                                    </div>
                                    <p className="text-xs text-muted mt-1">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="form-actions">
                    <button className="btn btn-secondary" onClick={onClose}>Close</button>
                    <button className="btn btn-primary" onClick={onClose}>
                        <User size={16} />
                        Contact Adjuster
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default ClaimDetailModal;
