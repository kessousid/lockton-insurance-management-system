import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    FileText,
    BarChart2,
    ShieldCheck,
    Settings,
    LogOut
} from 'lucide-react';
import SettingsPanel from './SettingsPanel';

const Sidebar = () => {
    const [showSettings, setShowSettings] = useState(false);

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { icon: Users, label: 'Clients', path: '/clients' },
        { icon: FileText, label: 'Policies', path: '/policies' },
        { icon: ShieldCheck, label: 'Claims', path: '/claims' },
        { icon: BarChart2, label: 'Analytics', path: '/analytics' },
    ];

    return (
        <>
            <aside className="sidebar">
                {/* Logo Area */}
                <div className="sidebar-header">
                    <ShieldCheck className="logo-icon" size={32} />
                    <div className="logo-text">
                        <h2>LOCKTON</h2>
                        <p>INSURANCE</p>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="sidebar-nav">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        >
                            {({ isActive }) => (
                                <>
                                    <item.icon size={20} className="nav-icon" />
                                    <span className="nav-label">{item.label}</span>
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                {/* Bottom Section */}
                <div className="sidebar-footer">
                    <button
                        className="nav-item"
                        onClick={() => setShowSettings(true)}
                    >
                        <Settings size={20} className="nav-icon" />
                        <span className="nav-label">Settings</span>
                    </button>
                    <button
                        className="nav-item logout"
                        onClick={() => {
                            if (confirm("Are you sure you want to sign out?")) {
                                window.location.reload();
                            }
                        }}
                    >
                        <LogOut size={20} className="nav-icon" />
                        <span className="nav-label">Sign Out</span>
                    </button>
                </div>

                {/* User Profile Snippet */}
                <div className="user-profile">
                    <div className="avatar">JD</div>
                    <div className="user-info">
                        <p className="user-name">John Doe</p>
                        <p className="user-role">Senior Broker</p>
                    </div>
                </div>
            </aside>

            {/* Settings Modal */}
            <SettingsPanel isOpen={showSettings} onClose={() => setShowSettings(false)} />
        </>
    );
};

export default Sidebar;
