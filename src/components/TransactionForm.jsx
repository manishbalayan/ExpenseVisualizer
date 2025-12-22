import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

const CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Utilities', 'Health', 'Other'];

const TransactionForm = ({ onAdd }) => {
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState('');
    const [category, setCategory] = useState(CATEGORIES[0]);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!title || !amount || !date) {
            setError('Please fill in all fields');
            return;
        }

        const numAmount = parseFloat(amount);
        if (isNaN(numAmount) || numAmount <= 0) {
            setError('Amount must be a positive number');
            return;
        }

        const newTransaction = {
            id: uuidv4(),
            title,
            amount: numAmount,
            date: new Date(date).toISOString(),
            category
        };

        onAdd(newTransaction);

        // Reset form
        setTitle('');
        setAmount('');
        setDate('');
        setCategory(CATEGORIES[0]);
    };

    const inputStyle = {
        width: '100%',
        padding: '0.75rem',
        borderRadius: 'var(--radius-md)',
        border: '1px solid #e5e7eb',
        marginTop: '0.5rem',
        fontSize: '1rem',
        backgroundColor: '#f9fafb',
        transition: 'border-color 0.2s',
    };

    const labelStyle = {
        display: 'block',
        fontSize: '0.875rem',
        fontWeight: '500',
        color: 'var(--color-text-main)',
        marginTop: '1rem',
    };

    return (
        <div className="card">
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--color-primary)' }}>Add New Transaction</h3>

            {error && (
                <div style={{
                    backgroundColor: '#fee2e2',
                    color: '#b91c1c',
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: '1rem',
                    fontSize: '0.875rem'
                }}>
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div>
                    <label style={labelStyle}>Title</label>
                    <input
                        type="text"
                        placeholder="e.g. Lunch with friends"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        style={inputStyle}
                    />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                        <label style={labelStyle}>Amount</label>
                        <input
                            type="number"
                            placeholder="0.00"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            style={inputStyle}
                            step="0.01"
                            min="0"
                        />
                    </div>
                    <div>
                        <label style={labelStyle}>Date</label>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            style={inputStyle}
                        />
                    </div>
                </div>

                <div>
                    <label style={labelStyle}>Category</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        style={inputStyle}
                    >
                        {CATEGORIES.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                <button
                    type="submit"
                    style={{
                        width: '100%',
                        marginTop: '1.5rem',
                        padding: '0.75rem',
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        fontWeight: '600',
                        borderRadius: 'var(--radius-md)',
                        boxShadow: '0 4px 6px -1px rgba(5, 150, 105, 0.4)'
                    }}
                    onMouseOver={(e) => e.target.style.opacity = '0.9'}
                    onMouseOut={(e) => e.target.style.opacity = '1'}
                >
                    Save Expense
                </button>
            </form>
        </div>
    );
};

export default TransactionForm;
