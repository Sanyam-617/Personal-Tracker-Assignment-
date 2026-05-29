function Balance({ income, expenses }) {
  const balance = income - expenses;

  const fmt = (n) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(n);

  return (
    <section className="balance-section">
      <div className={`balance-card main-balance ${balance >= 0 ? "positive" : "negative"}`}>
        <p className="card-label">Current Balance</p>
        <h2 className="card-amount">{fmt(balance)}</h2>
        <p className="card-hint">{balance >= 0 ? "You're in the green 🎉" : "Spending over income ⚠️"}</p>
      </div>

      <div className="balance-card income-card">
        <div className="card-icon income-icon">▲</div>
        <div>
          <p className="card-label">Total Income</p>
          <h3 className="card-amount">{fmt(income)}</h3>
        </div>
      </div>

      <div className="balance-card expense-card">
        <div className="card-icon expense-icon">▼</div>
        <div>
          <p className="card-label">Total Expenses</p>
          <h3 className="card-amount">{fmt(expenses)}</h3>
        </div>
      </div>
    </section>
  );
}

export default Balance;
