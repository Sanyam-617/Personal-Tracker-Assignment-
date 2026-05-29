import { useState } from "react";

function TransactionList({ transactions, onDelete }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = transactions.filter((t) => {
    const matchType = filter === "all" || t.type === filter;
    const matchSearch =
      t.description.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  const fmt = (n) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(n);

  return (
    <div className="card list-card">
      <div className="list-header">
        <h2 className="card-title">Transaction History</h2>
        <span className="tx-count">{filtered.length} record{filtered.length !== 1 ? "s" : ""}</span>
      </div>

      <div className="list-controls">
        <input
          className="search-input"
          type="text"
          placeholder="🔍 Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="filter-group">
          {["all", "income", "expense"].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "filter-active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p className="empty-icon">📭</p>
          <p>No transactions found.</p>
          <p className="empty-hint">Try adding one using the form above!</p>
        </div>
      ) : (
        <ul className="tx-list">
          {filtered.map((t) => (
            <li key={t.id} className={`tx-item ${t.type === "income" ? "tx-income" : "tx-expense"}`}>
              <div className="tx-left">
                <span className="tx-cat-badge">{t.category}</span>
                <div>
                  <p className="tx-desc">{t.description}</p>
                  <p className="tx-date">{t.date}</p>
                </div>
              </div>
              <div className="tx-right">
                <span className={`tx-amount ${t.type === "income" ? "amount-income" : "amount-expense"}`}>
                  {t.type === "income" ? "+" : "−"}{fmt(t.amount)}
                </span>
                <button
                  className="delete-btn"
                  onClick={() => onDelete(t.id)}
                  title="Delete transaction"
                >
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TransactionList;
