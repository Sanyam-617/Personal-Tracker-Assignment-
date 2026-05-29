# 💰 FinTrack — Personal Finance Tracker

A beginner-friendly Personal Finance Tracker built with **React + Vite + Chart.js**.  
Data is stored in **localStorage** — no backend, no database, no authentication needed.

---

## 📁 Project Structure

```
finance-tracker/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx               # React entry point
    ├── App.css                # All styles
    └── components/
        ├── App.jsx            # Root component + localStorage logic
        ├── Balance.jsx        # Balance / Income / Expense summary cards
        ├── TransactionForm.jsx# Add income or expense form
        ├── TransactionList.jsx# Filterable, searchable transaction history
        └── ExpenseChart.jsx   # Pie chart of expenses by category
```

---

## ✨ Features

| Feature | Details |
|---|---|
| ➕ Add Income | Categorised (Salary, Freelance, Investment, etc.) |
| ➖ Add Expense | Categorised (Food, Rent, Transport, etc.) |
| 💰 Balance Card | Live balance = Income − Expenses |
| 📊 Pie Chart | Expense breakdown by category (Chart.js) |
| 🔍 Search & Filter | Filter by All / Income / Expense + keyword search |
| 🗑️ Delete | Remove any transaction |
| 📤 Export CSV | Download all transactions as a `.csv` file |
| 💾 Persistence | All data saved in `localStorage` |
| 📱 Responsive | Works on mobile, tablet, and desktop |

---

## 🚀 Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or above
- npm (comes with Node.js)

### Steps

```bash
# 1. Go into the project folder
cd finance-tracker

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open your browser at: **http://localhost:5173**

---

## 🏗️ Build for Production

```bash
npm run build
```
The output will be in the `dist/` folder — ready to deploy on GitHub Pages, Vercel, or Netlify.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI components + state |
| Vite 5 | Dev server + bundler |
| Chart.js 4 | Pie chart visualisation |
| localStorage | Data persistence |
| Google Fonts | Space Grotesk + JetBrains Mono |
| CSS Variables | Theming & responsive layout |

---

## 📌 Notes for University Submission

- Uses **functional components** only
- Uses **React Hooks**: `useState`, `useEffect`, `useRef`
- No external state libraries (no Redux, no Zustand)
- No backend, no database
- Clean, readable, well-commented beginner-friendly code

---

Made with ❤️ as a University Mini Project
