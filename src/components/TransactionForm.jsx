import { useState } from "react";

const CATEGORIES = {
  income: ["Salary", "Freelance", "Investment", "Business", "Gift", "Other"],
  expense: ["Food", "Transport", "Shopping", "Rent", "Health", "Education", "Entertainment", "Utilities", "Other"],
};

function TransactionForm({ onAdd }) {
  const [type, setType] = useState("expense");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORIES.expense[0]);

  const handleTypeChange = (newType) => {
    setType(newType);
    setCategory(CATEGORIES[newType][0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim() || !amount || Number(amount) <= 0) {
      alert("Please fill all fields with valid values.");
      return;
    }
    onAdd({ type, description: description.trim(), amount: parseFloat(amount), category });
    setDescription("");
    setAmount("");
    setCategory(CATEGORIES[type][0]);
  };

  return (
    <div className="card form-card">
      <h2 className="card-title">Add Transaction</h2>

      <div className="type-toggle">
        <button
          type="button"
          className={`toggle-btn ${type === "income" ? "active-income" : ""}`}
          onClick={() => handleTypeChange("income")}
        >
          + Income
        </button>
        <button
          type="button"
          className={`toggle-btn ${type === "expense" ? "active-expense" : ""}`}
          onClick={() => handleTypeChange("expense")}
        >
          − Expense
        </button>
      </div>

      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label className="form-label">Description</label>
          <input
            className="form-input"
            type="text"
            placeholder="e.g. Monthly Salary"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={60}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Amount (₹)</label>
          <input
            className="form-input"
            type="number"
            placeholder="0.00"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Category</label>
          <select
            className="form-input"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES[type].map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className={`submit-btn ${type === "income" ? "submit-income" : "submit-expense"}`}
        >
          {type === "income" ? "+ Add Income" : "− Add Expense"}
        </button>
      </form>
    </div>
  );
}

export default TransactionForm;
