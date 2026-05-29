import { useState, useEffect } from "react";
import Balance from "./Balance";
import TransactionForm from "./TransactionForm";
import TransactionList from "./TransactionList";
import ExpenseChart from "./ExpenseChart";
import "../App.css";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const stored = localStorage.getItem("transactions");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now(),
      date: new Date().toLocaleDateString("en-IN"),
    };
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const exportCSV = () => {
    if (transactions.length === 0) return alert("No transactions to export!");
    const header = "Date,Description,Category,Type,Amount\n";
    const rows = transactions
      .map(
        (t) =>
          `${t.date},"${t.description}","${t.category}",${t.type},${t.amount}`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="logo-area">
            <span className="logo-icon">₹</span>
            <div>
              <h1 className="app-title">FinTrack</h1>
              <p className="app-subtitle">Personal Finance Manager</p>
            </div>
          </div>
          <button className="export-btn" onClick={exportCSV}>
            ↓ Export CSV
          </button>
        </div>
      </header>

      <main className="main-content">
        <Balance income={income} expenses={expenses} />

        <div className="two-col">
          <TransactionForm onAdd={addTransaction} />
          <ExpenseChart transactions={transactions} />
        </div>

        <TransactionList
          transactions={transactions}
          onDelete={deleteTransaction}
        />
      </main>

      <footer className="app-footer">
        <p>FinTrack — University Mini Project &nbsp;|&nbsp; Built with React + Chart.js</p>
      </footer>
    </div>
  );
}

export default App;
