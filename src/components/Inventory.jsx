import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Plus, Search, Filter, AlertTriangle, MoreVertical } from 'lucide-react';

const mockInventory = [
    { id: 1, name: 'MacBook Pro M3', category: 'Laptops', stock: 12, price: 2499, status: 'In Stock' },
    { id: 2, name: 'Logitech G Pro Mouse', category: 'Accessories', stock: 45, price: 129, status: 'In Stock' },
    { id: 3, name: 'Dell 27" 4K Monitor', category: 'Monitors', stock: 5, price: 599, status: 'Low Stock' },
    { id: 4, name: 'Mechanical Keyboard', category: 'Accessories', stock: 0, price: 159, status: 'Out of Stock' },
    { id: 5, name: 'USB-C Hub', category: 'Accessories', stock: 89, price: 49, status: 'In Stock' },
    { id: 6, name: 'iPad Air', category: 'Tablets', stock: 8, price: 599, status: 'Low Stock' },
];

const Inventory = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredInventory = mockInventory.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <h1 className="gradient-text">Inventory Management</h1>
                <button className="btn-primary">
                    <Plus size={18} />
                    Add Product
                </button>
            </div>

            <div className="glass-card" style={{ padding: '24px', marginBottom: '32px' }}>
                <div style={{ display: 'flex', gap: '16px' }}>
                    <div style={{ position: 'relative', flex: 1 }}>
                        <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                        <input
                            type="text"
                            placeholder="Search by name or category..."
                            style={{ paddingLeft: '40px' }}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="nav-item" style={{ marginBottom: 0, padding: '10px 20px', background: 'rgba(255,255,255,0.05)' }}>
                        <Filter size={18} />
                        <span>Filter</span>
                    </button>
                </div>
            </div>

            <div className="glass-card" style={{ overflow: 'hidden' }}>
                <table>
                    <thead>
                        <tr>
                            <th>Product Name</th>
                            <th>Category</th>
                            <th>Stock Level</th>
                            <th>Price</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredInventory.map((item) => (
                            <tr key={item.id}>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <div style={{
                                            width: '32px', height: '32px', borderRadius: '8px',
                                            background: 'rgba(99, 102, 241, 0.1)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            color: 'var(--primary)'
                                        }}>
                                            <Package size={16} />
                                        </div>
                                        <span style={{ fontWeight: 500 }}>{item.name}</span>
                                    </div>
                                </td>
                                <td>{item.category}</td>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <div style={{
                                            width: '100px', height: '6px', background: 'rgba(255,255,255,0.05)',
                                            borderRadius: '3px', overflow: 'hidden'
                                        }}>
                                            <div style={{
                                                width: `${Math.min(item.stock, 100)}%`, height: '100%',
                                                background: item.stock === 0 ? '#ef4444' : item.stock < 10 ? '#f59e0b' : '#10b981'
                                            }} />
                                        </div>
                                        <span style={{ fontSize: '0.85rem' }}>{item.stock}</span>
                                    </div>
                                </td>
                                <td>${item.price}</td>
                                <td>
                                    <span style={{
                                        padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600,
                                        background: item.status === 'In Stock' ? 'rgba(16, 185, 129, 0.1)' :
                                            item.status === 'Low Stock' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                        color: item.status === 'In Stock' ? '#10b981' :
                                            item.status === 'Low Stock' ? '#f59e0b' : '#ef4444',
                                        display: 'flex', alignItems: 'center', gap: '4px', width: 'fit-content'
                                    }}>
                                        {item.status === 'Low Stock' && <AlertTriangle size={12} />}
                                        {item.status}
                                    </span>
                                </td>
                                <td>
                                    <button style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}>
                                        <MoreVertical size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredInventory.length === 0 && (
                    <div style={{ padding: '40px', textAlign: 'center', color: '#94a3b8' }}>
                        No products found matching your search.
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default Inventory;
