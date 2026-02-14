import React, { useState } from 'react';
import Modal from './Modal';
import { Moon, Sun, Bell, BellOff, Globe, DollarSign, Check } from 'lucide-react';

const SettingsPanel = ({ isOpen, onClose }) => {
    const [settings, setSettings] = useState({
        darkMode: false,
        notifications: true,
        currency: 'USD',
        language: 'en',
        emailAlerts: true,
        autoRenew: true,
    });
    const [saved, setSaved] = useState(false);

    const toggleSetting = (key) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => {
            setSaved(false);
            onClose();
        }, 1500);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Settings" size="md">
            {saved ? (
                <div className="success-state">
                    <Check size={48} className="text-success" />
                    <h3 className="font-bold text-lg text-primary">Settings Saved!</h3>
                    <p className="text-muted text-sm">Your preferences have been updated.</p>
                </div>
            ) : (
                <div className="settings-grid">
                    {/* Appearance */}
                    <div className="settings-section">
                        <h4 className="settings-section-title">Appearance</h4>
                        <div className="settings-item">
                            <div className="settings-item-info">
                                {settings.darkMode ? <Moon size={18} /> : <Sun size={18} />}
                                <div>
                                    <p className="font-medium text-sm">Dark Mode</p>
                                    <p className="text-xs text-muted">Switch between light and dark themes</p>
                                </div>
                            </div>
                            <button
                                className={`toggle-btn ${settings.darkMode ? 'active' : ''}`}
                                onClick={() => toggleSetting('darkMode')}
                            >
                                <span className="toggle-knob"></span>
                            </button>
                        </div>
                    </div>

                    {/* Notifications */}
                    <div className="settings-section">
                        <h4 className="settings-section-title">Notifications</h4>
                        <div className="settings-item">
                            <div className="settings-item-info">
                                {settings.notifications ? <Bell size={18} /> : <BellOff size={18} />}
                                <div>
                                    <p className="font-medium text-sm">Push Notifications</p>
                                    <p className="text-xs text-muted">Receive real-time alerts for renewals and claims</p>
                                </div>
                            </div>
                            <button
                                className={`toggle-btn ${settings.notifications ? 'active' : ''}`}
                                onClick={() => toggleSetting('notifications')}
                            >
                                <span className="toggle-knob"></span>
                            </button>
                        </div>
                        <div className="settings-item">
                            <div className="settings-item-info">
                                <Bell size={18} />
                                <div>
                                    <p className="font-medium text-sm">Email Alerts</p>
                                    <p className="text-xs text-muted">Receive daily digest emails</p>
                                </div>
                            </div>
                            <button
                                className={`toggle-btn ${settings.emailAlerts ? 'active' : ''}`}
                                onClick={() => toggleSetting('emailAlerts')}
                            >
                                <span className="toggle-knob"></span>
                            </button>
                        </div>
                    </div>

                    {/* Regional */}
                    <div className="settings-section">
                        <h4 className="settings-section-title">Regional</h4>
                        <div className="settings-item">
                            <div className="settings-item-info">
                                <DollarSign size={18} />
                                <div>
                                    <p className="font-medium text-sm">Currency</p>
                                    <p className="text-xs text-muted">Display currency for premiums</p>
                                </div>
                            </div>
                            <select
                                className="settings-select"
                                value={settings.currency}
                                onChange={(e) => setSettings(prev => ({ ...prev, currency: e.target.value }))}
                            >
                                <option value="USD">USD ($)</option>
                                <option value="AED">AED (د.إ)</option>
                                <option value="GBP">GBP (£)</option>
                                <option value="EUR">EUR (€)</option>
                            </select>
                        </div>
                        <div className="settings-item">
                            <div className="settings-item-info">
                                <Globe size={18} />
                                <div>
                                    <p className="font-medium text-sm">Language</p>
                                    <p className="text-xs text-muted">Interface language preference</p>
                                </div>
                            </div>
                            <select
                                className="settings-select"
                                value={settings.language}
                                onChange={(e) => setSettings(prev => ({ ...prev, language: e.target.value }))}
                            >
                                <option value="en">English</option>
                                <option value="ar">Arabic (عربي)</option>
                                <option value="fr">French</option>
                            </select>
                        </div>
                    </div>

                    {/* Automation */}
                    <div className="settings-section">
                        <h4 className="settings-section-title">Automation</h4>
                        <div className="settings-item">
                            <div className="settings-item-info">
                                <Check size={18} />
                                <div>
                                    <p className="font-medium text-sm">Auto-Renew Alerts</p>
                                    <p className="text-xs text-muted">Automatically trigger renewal workflows 60 days before expiry</p>
                                </div>
                            </div>
                            <button
                                className={`toggle-btn ${settings.autoRenew ? 'active' : ''}`}
                                onClick={() => toggleSetting('autoRenew')}
                            >
                                <span className="toggle-knob"></span>
                            </button>
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="button" className="btn btn-primary" onClick={handleSave}>
                            <Check size={16} />
                            Save Settings
                        </button>
                    </div>
                </div>
            )}
        </Modal>
    );
};

export default SettingsPanel;
