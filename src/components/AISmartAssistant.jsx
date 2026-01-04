import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    BrainCircuit,
    TrendingUp,
    AlertCircle,
    CheckCircle2,
    Lightbulb,
    ArrowRight,
    Sparkles,
    Zap,
    RefreshCw,
    LineChart as LineChartIcon
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const projectionData = [
    { month: 'Jun', current: 3400, predicted: 3400 },
    { month: 'Jul', current: 4100, predicted: 4200 },
    { month: 'Aug', current: 3900, predicted: 4500 },
    { month: 'Sep', current: null, predicted: 5100 },
    { month: 'Oct', current: null, predicted: 5800 },
    { month: 'Nov', current: null, predicted: 6200 },
];

const AISmartAssistant = () => {
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [activeInsight, setActiveInsight] = useState(null);

    const insights = [
        {
            id: 1,
            title: 'Revenue Optimization',
            description: 'AI detected a 15% drop in recurring revenue from "Global Tech". Suggested action: Send a courtesy follow-up or offer a loyalty discount.',
            type: 'tip',
            icon: Lightbulb,
            color: '#f59e0b',
            action: 'Generate Follow-up Message'
        },
        {
            id: 2,
            title: 'Smart Stock Prediction',
            description: 'Machine learning model predicts "MacBook Pro M3" will trend up by 25% next month. Recommendation: Increase inventory by 10 units.',
            type: 'warning',
            icon: AlertCircle,
            color: '#8b5cf6',
            action: 'Create Purchase Order'
        },
        {
            id: 3,
            title: 'Cash Flow Forecast',
            description: 'Your cash flow is projected to be positive for the next 60 days. This is a great time for capital reinvestment.',
            type: 'success',
            icon: CheckCircle2,
            color: '#10b981',
            action: 'View Investment Options'
        }
    ];

    const handleRunAnalysis = () => {
        setIsAnalyzing(true);
        setTimeout(() => setIsAnalyzing(false), 2000);
    };

    return (
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{
                        background: 'linear-gradient(135deg, #6366f1, #ec4899)',
                        width: '48px', height: '48px', borderRadius: '14px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)'
                    }}>
                        <BrainCircuit color="white" size={28} />
                    </div>
                    <div>
                        <h1 className="gradient-text" style={{ marginBottom: '4px' }}>AI Smart Center</h1>
                        <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Deep learning powered business intelligence</p>
                    </div>
                </div>
                <button className="btn-primary" onClick={handleRunAnalysis} disabled={isAnalyzing}>
                    {isAnalyzing ? <RefreshCw className="animate-spin" size={18} /> : <Sparkles size={18} />}
                    {isAnalyzing ? 'Analyzing Data...' : 'Run Deep Analysis'}
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '24px', marginBottom: '32px' }}>
                <div className="glass-card" style={{ padding: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                        <h3>AI Revenue Projection</h3>
                        <div style={{ display: 'flex', gap: '12px', fontSize: '0.8rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#6366f1' }} />
                                <span>Current</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ec4899' }} />
                                <span>AI Predicted</span>
                            </div>
                        </div>
                    </div>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={projectionData}>
                                <defs>
                                    <linearGradient id="colorPred" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ec4899" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                                <Area type="monotone" dataKey="predicted" stroke="#ec4899" strokeWidth={3} fillOpacity={1} fill="url(#colorPred)" strokeDasharray="5 5" />
                                <Area type="monotone" dataKey="current" stroke="#6366f1" strokeWidth={3} fillOpacity={0} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '24px', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(236, 72, 153, 0.1))' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                        <Zap size={20} color="#f59e0b" />
                        <h3 style={{ margin: 0 }}>Smart Draft Gen</h3>
                    </div>
                    <p style={{ color: '#cbd5e1', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '24px' }}>
                        Our AI can draft your next 5 invoices based on recurring client patterns and stock availability.
                    </p>
                    <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '24px' }}>
                        <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '8px' }}>Draft Preview</div>
                        <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '4px' }}>Invoice for Acme Corp</div>
                        <div style={{ color: 'var(--primary)', fontSize: '0.85rem' }}>12x MacBook Pro M3 ... $29,988</div>
                    </div>
                    <button className="btn-primary" style={{ width: '100%' }}>
                        Approve All Drafts
                    </button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                {insights.map((insight, i) => (
                    <motion.div
                        key={i}
                        className="glass-card"
                        style={{ padding: '24px', position: 'relative', overflow: 'hidden' }}
                        whileHover={{ y: -5 }}
                    >
                        <div style={{
                            position: 'absolute', top: '-10px', right: '-10px',
                            width: '80px', height: '80px',
                            background: insight.color, opacity: 0.05,
                            borderRadius: '50%'
                        }} />

                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                            <div style={{
                                width: '36px', height: '36px', borderRadius: '10px',
                                background: `${insight.color}20`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: insight.color
                            }}>
                                <insight.icon size={20} />
                            </div>
                            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{insight.title}</h3>
                        </div>

                        <p style={{ color: '#cbd5e1', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '24px' }}>
                            {insight.description}
                        </p>

                        <button style={{
                            background: 'none', border: 'none', color: 'var(--primary)',
                            fontWeight: 600, cursor: 'pointer', display: 'flex',
                            alignItems: 'center', gap: '8px', fontSize: '0.9rem'
                        }}>
                            {insight.action} <ArrowRight size={14} />
                        </button>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default AISmartAssistant;
