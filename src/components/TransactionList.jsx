import React from 'react';
import { format } from 'date-fns';

const TransactionList = ({ transactions, onDelete }) => {
    const recentTransactions = transactions.slice(0, 10);

    if (transactions.length === 0) {
        return (
            <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-lg)' }}>
                <p style={{ color: 'var(--color-text-muted)' }}>No expenses yet. Add one to get started!</p>
            </div>
        );
    }

    const getCategoryEmoji = (cat) => {
        switch (cat) {
            case 'Food': return '🍔';
            case 'Transport': return '🚕';
            case 'Entertainment': return '🎬';
            case 'Utilities': return '💡';
            case 'Health': return '💊';
            default: return '📦'; 
        }
    };

    return (
        <div className="card">
            <h3 style={{ marginBottom: '1rem', color: 'var(--color-primary)' }}>Recent Activity</h3>
            <ul style={{ listStyle: 'none' }}>
                {recentTransactions.map((t) => (
                    <li key={t.id} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.75rem 0',
                        borderBottom: '1px solid #f3f4f6'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{
                                fontSize: '1.5rem',
                                width: '40px',
                                textAlign: 'center'
                            }}>
                                {getCategoryEmoji(t.category)}
                            </div>
                            <div>
                                <div style={{ fontWeight: '600', color: 'var(--color-text-main)' }}>{t.title}</div>
                                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                                    {format(new Date(t.date), 'MMM d, yyyy')} • {t.category}
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span style={{ fontWeight: 'bold', color: 'var(--color-danger)' }}>
                                -${t.amount.toFixed(2)}
                            </span>
                            <button
                                onClick={() => onDelete(t.id)}
                                style={{
                                    background: 'none',
                                    color: 'var(--color-text-muted)',
                                    padding: '4px',
                                    borderRadius: '4px',
                                }}
                                onMouseOver={(e) => e.target.style.color = 'var(--color-danger)'}
                                onMouseOut={(e) => e.target.style.color = 'var(--color-text-muted)'}
                                aria-label="Delete transaction"
                            >
                                ✕
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TransactionList;
