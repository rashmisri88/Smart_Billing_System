import "../styles/dashboard.css";

function Dashboard() {
  const pendingPayments = [
    { name: "Akash", amount: 5000 },
    { name: "Vikram", amount: 4200 },
    { name: "Riya", amount: 3100 },
  ];

  const topCustomers = [
    { name: "Rashmi", spent: 45000 },
    { name: "Sanya", spent: 38000 },
    { name: "Amit", spent: 32000 },
  ];

  return (
    <div className="page">
      <h1>Business Dashboard</h1>

      {/* KPI CARDS */}
      <div className="cards">
        <div className="card blue">₹7.3L <span>Total Revenue</span></div>
        <div className="card green">₹1.35L <span>Total GST</span></div>
        <div className="card purple">120 <span>Invoices</span></div>
        <div className="card orange">50 <span>Customers</span></div>
      </div>

      {/* TODAY SNAPSHOT */}
      <div className="section">
        <h2>📊 Today’s Snapshot</h2>
        <div className="snapshot">
          <div>💰 Revenue: <b>₹12,500</b></div>
          <div>🧾 Invoices: <b>6</b></div>
          <div>⏳ Pending: <b>3</b></div>
        </div>
      </div>

      {/* PENDING PAYMENTS */}
      <div className="section">
        <h2>⏳ Pending Payments</h2>
        <div className="pending-grid">
          {pendingPayments.map((p, i) => (
            <div key={i} className="pending-card">
              <span>{p.name}</span>
              <b>₹{p.amount}</b>
            </div>
          ))}
        </div>
      </div>

      {/* PAYMENT STATUS */}
      <div className="section">
        <h2>💳 Payment Status</h2>
        <div className="payment-status">
          <div className="status paid">
            <b>85%</b>
            <span>Paid</span>
          </div>
          <div className="status pending">
            <b>15%</b>
            <span>Pending</span>
          </div>
        </div>
      </div>

      {/* TOP CUSTOMERS */}
      <div className="section">
        <h2>⭐ Top Customers</h2>
        <div className="top-customers">
          {topCustomers.map((c, i) => (
            <div className="customer-card" key={i}>
              <div className="customer-name">{c.name}</div>
              <div className="customer-amount">₹{c.spent}</div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${(c.spent / 50000) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SMART INSIGHTS */}
      <div className="section insight">
        <h2>💡 Smart Insights</h2>
        <p>• Pending payments increased this week</p>
        <p>• GST contribution improved by 12%</p>
        <p>• Best sales day: Friday</p>
      </div>

      {/* QUICK ACTIONS */}
      <div className="actions">
        <button className="action-btn">+ New Invoice</button>
        <button className="action-btn">+ Add Customer</button>
        <button className="action-btn">View Reports</button>
      </div>
    </div>
  );
}

export default Dashboard;
