import React, { useState } from "react";
import "../styles/reports.css";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

function Reports() {
  // Sample data for charts
  const [data, setData] = useState([
    { month: "Jan", revenue: 120000, gst: 18000 },
    { month: "Feb", revenue: 150000, gst: 22500 },
    { month: "Mar", revenue: 130000, gst: 19500 },
    { month: "Apr", revenue: 170000, gst: 25500 },
    { month: "May", revenue: 160000, gst: 24000 },
  ]);

  return (
    <div className="page">
      <h1>Reports</h1>

      {/* Summary cards */}
      <div className="report-cards">
        <div className="card blue">₹7,30,000<br/><span>Total Revenue</span></div>
        <div className="card green">₹1,35,000<br/><span>Total GST</span></div>
        <div className="card orange">120<br/><span>Total Invoices</span></div>
        <div className="card purple">50<br/><span>Total Customers</span></div>
      </div>

      {/* Sales Chart */}
      <div className="chart-container">
        <h2>Monthly Sales & GST</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="month" stroke="white" />
            <YAxis stroke="white" />
            <Tooltip />
            <Line type="monotone" dataKey="revenue" stroke="#38ef7d" strokeWidth={3} />
            <Line type="monotone" dataKey="gst" stroke="#00c6ff" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Reports;
