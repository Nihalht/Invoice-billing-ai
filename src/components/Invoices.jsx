import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FileText,
    Plus,
    Trash2,
    Download,
    Send,
    ChevronRight,
    User,
    Calendar,
    Hash
} from 'lucide-react';
import { generateInvoicePDF } from '../utils/pdfGenerator';

const mockInvoices = [
    { id: 'INV-001', client: 'Acme Corp', date: '2024-03-20', amount: 1250.00, status: 'Paid' },
    { id: 'INV-002', client: 'Global Tech', date: '2024-03-18', amount: 850.50, status: 'Pending' },
    { id: 'INV-003', client: 'Starlight Inc', date: '2024-03-15', amount: 2100.00, status: 'Overdue' },
];

const Invoices = () => {
    const [showCreate, setShowCreate] = useState(false);
    const [items, setItems] = useState([{ description: '', quantity: 1, price: 0 }]);
    const [client, setClient] = useState('');

    const addItem = () => setItems([...items, { description: '', quantity: 1, price: 0 }]);
    const removeItem = (index) => setItems(items.filter((_, i) => i !== index));
    const updateItem = (index, field, value) => {
        const newItems = [...items];
        newItems[index][field] = value;
        setItems(newItems);
    };

    const calculateTotal = () => items.reduce((sum, item) => sum + (item.quantity * item.price), 0);

    return (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <h1 className="gradient-text">Invoices</h1>
                <button className="btn-primary" onClick={() => setShowCreate(true)}>
                    <Plus size={18} />
                    New Invoice
                </button>
            </div>

            <AnimatePresence>
                {showCreate ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="glass-card"
                        style={{ padding: '32px', marginBottom: '32px' }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h3>Create New Invoice</h3>
                            <button
                                onClick={() => setShowCreate(false)}
                                style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
                            >
                                Close
                            </button>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: '#94a3b8' }}>Client Name</label>
                                <div style={{ position: 'relative' }}>
                                    <User size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                                    <input
                                        type="text"
                                        placeholder="Enter client name"
                                        style={{ paddingLeft: '40px' }}
                                        value={client}
                                        onChange={(e) => setClient(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: '#94a3b8' }}>Invoice ID</label>
                                <div style={{ position: 'relative' }}>
                                    <Hash size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                                    <input type="text" value="INV-2024-004" readOnly style={{ paddingLeft: '40px', background: 'rgba(255,255,255,0.02)' }} />
                                </div>
                            </div>
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr 1fr 40px', gap: '16px', marginBottom: '12px', color: '#94a3b8', fontSize: '0.85rem' }}>
                                <div>Description</div>
                                <div>Qty</div>
                                <div>Price</div>
                                <div></div>
                            </div>
                            {items.map((item, index) => (
                                <div key={index} style={{ display: 'grid', gridTemplateColumns: '3fr 1fr 1fr 40px', gap: '16px', marginBottom: '12px' }}>
                                    <input
                                        type="text"
                                        placeholder="Item description"
                                        value={item.description}
                                        onChange={(e) => updateItem(index, 'description', e.target.value)}
                                    />
                                    <input
                                        type="number"
                                        value={item.quantity}
                                        onChange={(e) => updateItem(index, 'quantity', parseInt(e.target.value) || 0)}
                                    />
                                    <input
                                        type="number"
                                        placeholder="0.00"
                                        value={item.price}
                                        onChange={(e) => updateItem(index, 'price', parseFloat(e.target.value) || 0)}
                                    />
                                    <button
                                        onClick={() => removeItem(index)}
                                        style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            ))}
                            <button
                                onClick={addItem}
                                style={{
                                    background: 'rgba(99, 102, 241, 0.1)',
                                    color: 'var(--primary)',
                                    border: 'none',
                                    padding: '8px 16px',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    fontSize: '0.9rem',
                                    fontWeight: 600
                                }}
                            >
                                + Add Item
                            </button>
                        </div>

                        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                            <div style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
                                Tax (0%): $0.00
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '4px' }}>Total Amount</div>
                                <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-main)' }}>${calculateTotal().toFixed(2)}</div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '16px', marginTop: '32px' }}>
                            <button
                                className="btn-primary"
                                style={{ flex: 1 }}
                                onClick={() => generateInvoicePDF({ id: 'INV-2024-004', client, date: new Date().toLocaleDateString(), items })}
                            >
                                <Download size={18} />
                                Generate PDF
                            </button>
                            <button className="btn-primary" style={{ flex: 1, background: 'linear-gradient(135deg, #10b981, #059669)' }}>
                                <Send size={18} />
                                Send to Client
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <div className="glass-card">
                        <table>
                            <thead>
                                <tr>
                                    <th>Invoice ID</th>
                                    <th>Client</th>
                                    <th>Date</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {mockInvoices.map((inv) => (
                                    <tr key={inv.id}>
                                        <td><span style={{ fontWeight: 600, color: 'var(--primary)' }}>{inv.id}</span></td>
                                        <td>{inv.client}</td>
                                        <td>{inv.date}</td>
                                        <td>${inv.amount.toFixed(2)}</td>
                                        <td>
                                            <span style={{
                                                padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600,
                                                background: inv.status === 'Paid' ? 'rgba(16, 185, 129, 0.1)' :
                                                    inv.status === 'Pending' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                                color: inv.status === 'Paid' ? '#10b981' :
                                                    inv.status === 'Pending' ? '#f59e0b' : '#ef4444'
                                            }}>
                                                {inv.status}
                                            </span>
                                        </td>
                                        <td>
                                            <button style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}>
                                                <ChevronRight size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default Invoices;
