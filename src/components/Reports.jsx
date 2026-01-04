import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { FileDown, Printer, Filter, Calendar, TrendingUp, Wallet, Receipt } from 'lucide-react';
import { generateReportPDF } from '../utils/pdfGenerator';

const reportData = [
    { month: 'Jan', revenue: 4500, expenses: 3200, tax: 450 },
    { month: 'Feb', revenue: 5200, expenses: 3100, tax: 520 },
    { month: 'Mar', revenue: 4800, expenses: 3800, tax: 480 },
    { month: 'Apr', revenue: 6100, expenses: 4200, tax: 610 },
    { month: 'May', revenue: 5900, expenses: 3900, tax: 590 },
];

const categoryData = [
    { name: 'Hardware', value: 4500, color: '#6366f1' },
    { name: 'Software', value: 2100, color: '#ec4899' },
    { name: 'Services', value: 1200, color: '#8b5cf6' },
    { name: 'Others', value: 800, color: '#10b981' },
];

const Reports = () => {
    const [timeframe, setTimeframe] = useState('Monthly');

    const handleDownload = () => {
        const data = {
            sections: [
                { title: 'Executive Summary', content: 'Total revenue for this period reached $26,500, reflecting a 12% growth compared to the previous quarter. Operating expenses remained stable at $18,200.' },
                { title: 'Revenue by Category', content: 'Hardware sales led the performance at 45%, followed by Software licenses at 21%.' },
                { title: 'Tax & Compliance', content: 'Estimated tax liabilities for the current period sum up to $2,650 based on standard regional rates.' }
            ]
        };
        generateReportPDF(data);
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h1 className="gradient-text" style={{ marginBottom: '4px' }}>Business Reports</h1>
                    <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Comprehensive data analysis and export</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="nav-item" style={{ marginBottom: 0, padding: '10px 20px', background: 'rgba(255,255,255,0.05)' }}>
                        <Calendar size={18} />
                        <span>{timeframe}</span>
                    </button>
                    <button className="btn-primary" onClick={handleDownload}>
                        <FileDown size={18} />
                        Download PDF
                    </button>
                </div>
            </div>

            <div className="stat-grid">
                <div className="glass-card stat-card">
                    <TrendingUp size={24} color="#6366f1" style={{ marginBottom: '12px' }} />
                    <div className="stat-label">Net Profit</div>
                    <div className="stat-value">$18,240</div>
                    <div style={{ color: '#10b981', fontSize: '0.8rem' }}>+15.4% Margin</div>
                </div>
                <div className="glass-card stat-card">
                    <Wallet size={24} color="#ec4899" style={{ marginBottom: '12px' }} />
                    <div className="stat-label">Total Expenses</div>
                    <div className="stat-value">$8,450</div>
                    <div style={{ color: '#ef4444', fontSize: '0.8rem' }}>+2.1% spike</div>
                </div>
                <div className="glass-card stat-card">
                    <Receipt size={24} color="#10b981" style={{ marginBottom: '12px' }} />
                    <div className="stat-label">Tax Liability</div>
                    <div className="stat-value">$2,650</div>
                    <div style={{ color: '#94a3b8', fontSize: '0.8rem' }}>Accrued</div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '24px', marginBottom: '32px' }}>
                <div className="glass-card" style={{ padding: '24px' }}>
                    <h3>Revenue vs Expenses</h3>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={reportData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                                <Bar dataKey="revenue" fill="#6366f1" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="expenses" fill="#ec4899" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '24px' }}>
                    <h3>Revenue Sources</h3>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                        {categoryData.map(c => (
                            <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: c.color }} />
                                <span>{c.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Reports;
