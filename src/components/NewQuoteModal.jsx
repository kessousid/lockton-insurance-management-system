import React, { useState } from 'react';
import Modal from './Modal';
import { Send, CheckCircle } from 'lucide-react';
import { useQuotes } from '../context/QuoteContext';

const lineLabels = {
    general_liability: 'General Liability',
    cyber_liability: 'Cyber Liability',
    workers_comp: 'Workers Compensation',
    property: 'Commercial Property',
    dno: 'Directors & Officers',
    professional_liability: 'Professional Liability',
};

const NewQuoteModal = ({ isOpen, onClose }) => {
    const { addQuote } = useQuotes();
    const [submitted, setSubmitted] = useState(false);
    const [newQuoteId, setNewQuoteId] = useState('');
    const [formData, setFormData] = useState({
        clientName: '',
        lineOfBusiness: 'general_liability',
        effectiveDate: '',
        coverageAmount: '',
        notes: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const quote = addQuote({
            ...formData,
            lineOfBusinessLabel: lineLabels[formData.lineOfBusiness] || formData.lineOfBusiness,
        });
        setNewQuoteId(quote.id);
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setFormData({ clientName: '', lineOfBusiness: 'general_liability', effectiveDate: '', coverageAmount: '', notes: '' });
            onClose();
        }, 2500);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create New Quote" size="md">
            {submitted ? (
                <div className="success-state">
                    <CheckCircle size={48} className="text-success" />
                    <h3 className="font-bold text-lg text-primary">Quote Submitted!</h3>
                    <p className="text-muted text-sm">Quote <strong>{newQuoteId}</strong> has been sent to the underwriting team.</p>
                    <p className="text-xs text-muted">You can track it under <strong>Clients → Quotes</strong> tab.</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="form-grid">
                    <div className="form-group">
                        <label className="form-label">Client Name *</label>
                        <input
                            type="text"
                            name="clientName"
                            value={formData.clientName}
                            onChange={handleChange}
                            className="form-input"
                            placeholder="e.g. Acme Corporation"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Line of Business *</label>
                        <select
                            name="lineOfBusiness"
                            value={formData.lineOfBusiness}
                            onChange={handleChange}
                            className="form-input"
                        >
                            <option value="general_liability">General Liability</option>
                            <option value="cyber_liability">Cyber Liability</option>
                            <option value="workers_comp">Workers Compensation</option>
                            <option value="property">Commercial Property</option>
                            <option value="dno">Directors & Officers</option>
                            <option value="professional_liability">Professional Liability</option>
                        </select>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Effective Date *</label>
                            <input
                                type="date"
                                name="effectiveDate"
                                value={formData.effectiveDate}
                                onChange={handleChange}
                                className="form-input"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Coverage Amount *</label>
                            <input
                                type="text"
                                name="coverageAmount"
                                value={formData.coverageAmount}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="e.g. $1,000,000"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Additional Notes</label>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            className="form-input form-textarea"
                            placeholder="Any special requirements or details..."
                            rows={3}
                        />
                    </div>

                    <div className="form-actions">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary">
                            <Send size={16} />
                            Submit Quote Request
                        </button>
                    </div>
                </form>
            )}
        </Modal>
    );
};

export default NewQuoteModal;
