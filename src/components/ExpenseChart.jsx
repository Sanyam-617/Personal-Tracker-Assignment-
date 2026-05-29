import { useEffect, useRef } from "react";
import { Chart, ArcElement, Tooltip, Legend, PieController } from "chart.js";

Chart.register(ArcElement, Tooltip, Legend, PieController);

const COLORS = [
  "#6366f1", "#f59e0b", "#10b981", "#ef4444",
  "#3b82f6", "#ec4899", "#8b5cf6", "#14b8a6", "#f97316",
];

function ExpenseChart({ transactions }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  const expenses = transactions.filter((t) => t.type === "expense");

  const categoryTotals = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
    return acc;
  }, {});

  const labels = Object.keys(categoryTotals);
  const data = Object.values(categoryTotals);

  useEffect(() => {
    if (!canvasRef.current) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    if (labels.length === 0) return;

    chartRef.current = new Chart(canvasRef.current, {
      type: "pie",
      data: {
        labels,
        datasets: [
          {
            data,
            backgroundColor: COLORS.slice(0, labels.length),
            borderWidth: 2,
            borderColor: "#1e293b",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              color: "#94a3b8",
              font: { size: 12 },
              padding: 14,
              boxWidth: 12,
            },
          },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
                const pct = ((ctx.parsed / total) * 100).toFixed(1);
                return ` ₹${ctx.parsed.toLocaleString("en-IN")} (${pct}%)`;
              },
            },
          },
        },
      },
    });

    return () => {
      if (chartRef.current) chartRef.current.destroy();
    };
  }, [transactions]);

  return (
    <div className="card chart-card">
      <h2 className="card-title">Expense Breakdown</h2>
      {labels.length === 0 ? (
        <div className="empty-state chart-empty">
          <p className="empty-icon">📊</p>
          <p>No expense data yet.</p>
          <p className="empty-hint">Add some expenses to see the chart!</p>
        </div>
      ) : (
        <div className="chart-wrapper">
          <canvas ref={canvasRef}></canvas>
        </div>
      )}
    </div>
  );
}

export default ExpenseChart;
