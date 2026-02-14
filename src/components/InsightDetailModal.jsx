import React from 'react';
import Modal from './Modal';
import { AlertTriangle, Lightbulb, Clock, Target, DollarSign, Calendar, User, Shield, CheckCircle } from 'lucide-react';

const InsightDetailModal = ({ isOpen, onClose, insight }) => {
    if (!insight) return null;

    const typeConfig = {
        risk: { icon: AlertTriangle, label: 'Risk Alert', color: '#EF4444', bgColor: '#FEE2E2' },
        opportunity: { icon: Lightbulb, label: 'Opportunity', color: '#F59E0B', bgColor: '#FEF3C7' },
        reminder: { icon: Clock, label: 'Reminder', color: '#3B82F6', bgColor: '#DBEAFE' },
    };

    const config = typeConfig[insight.type] || typeConfig.reminder;
    const TypeIcon = config.icon;
    const detail = insight.detail || {};

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`${config.label}: ${insight.client}`} size="lg">
            <div className="flex flex-col gap-6">
                {/* Top Banner */}
                <div className="insight-detail-banner" style={{ backgroundColor: config.bgColor, borderLeft: `4px solid ${config.color}` }}>
                    <div className="flex items-center gap-3">
                        <TypeIcon size={24} style={{ color: config.color }} />
                        <div>
                            <p className="font-bold text-primary">{insight.client}</p>
                            <p className="text-sm text-muted">{insight.message}</p>
                        </div>
                    </div>
                </div>

                {/* Detail Grid */}
                <div className="insight-detail-grid">
                    {insight.type === 'risk' && (
                        <>
                            <div className="detail-card">
                                <div className="detail-card-header">
                                    <Target size={16} />
                                    <span>Risk Score</span>
                                </div>
                                <p className="detail-card-value" style={{ color: config.color }}>{detail.riskScore}/100</p>
                                <div className="risk-bar">
                                    <div className="risk-bar-fill" style={{ width: `${detail.riskScore}%`, backgroundColor: config.color }}></div>
                                </div>
                            </div>
                            <div className="detail-card">
                                <div className="detail-card-header">
                                    <DollarSign size={16} />
                                    <span>Current Premium</span>
                                </div>
                                <p className="detail-card-value">{detail.currentPremium}</p>
                            </div>
                            <div className="detail-card">
                                <div className="detail-card-header">
                                    <Calendar size={16} />
                                    <span>Renewal Date</span>
                                </div>
                                <p className="detail-card-value">{detail.renewalDate}</p>
                            </div>
                            <div className="detail-card">
                                <div className="detail-card-header">
                                    <User size={16} />
                                    <span>Last Contact</span>
                                </div>
                                <p className="detail-card-value">{detail.lastContact}</p>
                            </div>
                            <div className="detail-card full-width">
                                <div className="detail-card-header">
                                    <Shield size={16} />
                                    <span>Claim History</span>
                                </div>
                                <p className="text-sm">{detail.claimHistory}</p>
                            </div>
                            <div className="detail-card full-width">
                                <div className="detail-card-header">
                                    <AlertTriangle size={16} />
                                    <span>Impact if Lost</span>
                                </div>
                                <p className="text-sm font-semibold" style={{ color: config.color }}>{detail.impactIfLost}</p>
                            </div>
                        </>
                    )}

                    {insight.type === 'opportunity' && (
                        <>
                            <div className="detail-card">
                                <div className="detail-card-header">
                                    <Shield size={16} />
                                    <span>Current Coverage</span>
                                </div>
                                <div className="flex gap-2 flex-wrap">
                                    {detail.currentCoverage?.map((c, i) => (
                                        <span key={i} className="chip active">{c}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="detail-card">
                                <div className="detail-card-header">
                                    <AlertTriangle size={16} />
                                    <span>Missing Coverage</span>
                                </div>
                                <span className="chip pending">{detail.missingCoverage}</span>
                            </div>
                            <div className="detail-card">
                                <div className="detail-card-header">
                                    <DollarSign size={16} />
                                    <span>Estimated Premium</span>
                                </div>
                                <p className="detail-card-value">{detail.estimatedPremium}</p>
                            </div>
                            <div className="detail-card">
                                <div className="detail-card-header">
                                    <Target size={16} />
                                    <span>Industry Adoption</span>
                                </div>
                                <p className="detail-card-value">{detail.industryAdoption}</p>
                            </div>
                            <div className="detail-card full-width">
                                <div className="detail-card-header">
                                    <DollarSign size={16} />
                                    <span>Potential Revenue</span>
                                </div>
                                <p className="text-sm font-semibold text-success">{detail.potentialRevenue}</p>
                            </div>
                        </>
                    )}

                    {insight.type === 'reminder' && (
                        <>
                            <div className="detail-card">
                                <div className="detail-card-header">
                                    <Shield size={16} />
                                    <span>Policy</span>
                                </div>
                                <p className="detail-card-value">{detail.policyNumber}</p>
                                <p className="text-xs text-muted">{detail.policyType}</p>
                            </div>
                            <div className="detail-card">
                                <div className="detail-card-header">
                                    <DollarSign size={16} />
                                    <span>Current Premium</span>
                                </div>
                                <p className="detail-card-value">{detail.currentPremium}</p>
                            </div>
                            <div className="detail-card">
                                <div className="detail-card-header">
                                    <Calendar size={16} />
                                    <span>Expiry Date</span>
                                </div>
                                <p className="detail-card-value">{detail.expiryDate}</p>
                            </div>
                            <div className="detail-card">
                                <div className="detail-card-header">
                                    <Clock size={16} />
                                    <span>Days Until Expiry</span>
                                </div>
                                <p className="detail-card-value" style={{ color: config.color }}>{detail.daysUntilExpiry} days</p>
                            </div>
                            <div className="detail-card full-width">
                                <div className="detail-card-header">
                                    <CheckCircle size={16} />
                                    <span>Renewal Options</span>
                                </div>
                                <ul className="renewal-options-list">
                                    {detail.renewalOptions?.map((opt, i) => (
                                        <li key={i}>{opt}</li>
                                    ))}
                                </ul>
                            </div>
                        </>
                    )}
                </div>

                {/* Recommendation */}
                <div className="recommendation-box">
                    <h4 className="font-semibold text-sm text-primary mb-2">AI Recommendation</h4>
                    <p className="text-sm text-muted">{detail.recommendation}</p>
                </div>

                {/* Action Buttons */}
                <div className="form-actions">
                    <button className="btn btn-secondary" onClick={onClose}>Close</button>
                    <button className="btn btn-primary" onClick={onClose}>
                        {insight.action}
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default InsightDetailModal;
