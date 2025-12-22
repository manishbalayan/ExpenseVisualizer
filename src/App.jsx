import React, { useState, useEffect, useMemo } from 'react';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import ExpenseChart from './components/ExpenseChart';

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const totalBalance = useMemo(() => {
    return transactions.reduce((acc, t) => acc + t.amount, 0);
  }, [transactions]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning!';
    if (hour < 18) return 'Good afternoon!';
    return 'Good evening!';
  };

  return (
    <div className="container" style={{ padding: '2rem 1rem', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{
        marginBottom: '2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <h1 style={{
            color: 'var(--color-primary)',
            fontSize: '2rem',
            fontWeight: '700',
            letterSpacing: '-0.025em'
          }}>My Money Tracker</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem' }}>
            {getGreeting()} Here is where your money went.
          </p>
        </div>
        <div className="card" style={{
          padding: '1rem 1.5rem',
          backgroundColor: 'var(--color-primary)',
          color: 'white',
          minWidth: '200px'
        }}>
          <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Total Expenses</div>
          <div style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>
            ${totalBalance.toFixed(2)}
          </div>
        </div>
      </header>

      <main style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.5rem',
        alignItems: 'start'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <TransactionForm onAdd={addTransaction} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <ExpenseChart transactions={transactions} />
          <TransactionList transactions={transactions} onDelete={deleteTransaction} />
        </div>
      </main>
    </div>
  );
}

export default App;
