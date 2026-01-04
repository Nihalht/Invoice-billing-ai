import React, { useState } from 'react';
import {
    LayoutDashboard,
    Package,
    FileText,
    Settings,
    Users,
    BrainCircuit,
    TrendingUp,
    PlusCircle,
    Search,
    BarChart3
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Dashboard from './components/Dashboard';
import Inventory from './components/Inventory';
import Invoices from './components/Invoices';
import Reports from './components/Reports';
import AISmartAssistant from './components/AISmartAssistant';

const App = () => {
    const [activeTab, setActiveTab] = useState('dashboard');

    const navItems = [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { id: 'inventory', icon: Package, label: 'Inventory' },
        { id: 'invoices', icon: FileText, label: 'Invoices' },
        { id: 'reports', icon: BarChart3, label: 'Reports' },
        { id: 'ai-assistant', icon: BrainCircuit, label: 'AI Insights' },
        { id: 'settings', icon: Settings, label: 'Settings' }
    ];

    return (
        <div className="app-container">
            <aside className="sidebar">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px', padding: '0 8px' }}>
                    <div style={{
                        background: 'linear-gradient(135deg, #6366f1, #ec4899)',
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <BrainCircuit color="white" size={24} />
                    </div>
                    <span style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-1px' }}>InvoAI</span>
                </div>

                <nav>
                    {navItems.map((item) => (
                        <div
                            key={item.id}
                            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(item.id)}
                        >
                            <item.icon size={20} />
                            <span style={{ fontWeight: 500 }}>{item.label}</span>
                        </div>
                    ))}
                </nav>

                <div style={{ marginTop: 'auto', padding: '16px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)' }}>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '8px' }}>Storage Limit</div>
                    <div style={{ height: '6px', background: '#1e293b', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ width: '65%', height: '100%', background: 'var(--primary)' }} />
                    </div>
                    <div style={{ fontSize: '0.75rem', marginTop: '8px', color: '#cbd5e1' }}>6.5GB of 10GB used</div>
                </div>
            </aside>

            <main className="main-content">
                <header style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '40px'
                }}>
                    <div style={{ position: 'relative', width: '300px' }}>
                        <Search
                            size={18}
                            style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }}
                        />
                        <input
                            type="text"
                            placeholder="Quick search..."
                            style={{ paddingLeft: '40px' }}
                        />
                    </div>
                    <button className="btn-primary" onClick={() => setActiveTab('invoices')}>
                        <PlusCircle size={18} />
                        Create Invoice
                    </button>
                </header>

                <AnimatePresence mode="wait">
                    {activeTab === 'dashboard' && <Dashboard key="dashboard" />}
                    {activeTab === 'inventory' && <Inventory key="inventory" />}
                    {activeTab === 'invoices' && <Invoices key="invoices" />}
                    {activeTab === 'reports' && <Reports key="reports" />}
                    {activeTab === 'ai-assistant' && <AISmartAssistant key="ai-assistant" />}
                    {activeTab !== 'dashboard' && activeTab !== 'inventory' && activeTab !== 'invoices' && activeTab !== 'reports' && activeTab !== 'ai-assistant' && (
                        <motion.div
                            key="content"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <h1>{navItems.find(i => i.id === activeTab)?.label}</h1>
                            <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
                                <p style={{ color: '#94a3b8' }}>Component for {activeTab} coming soon...</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
        </div>
    );
};

export default App;
