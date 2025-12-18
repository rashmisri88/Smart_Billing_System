import React, { useState } from "react";
import "../styles/settings.css";

function Settings() {
  const [businessName, setBusinessName] = useState("Smart Billing Co.");
  const [gstNumber, setGstNumber] = useState("22AAAAA0000A1Z5");
  const [contact, setContact] = useState("9876543210");
  const [theme, setTheme] = useState("light");
  const [currency, setCurrency] = useState("₹");
  const [invoicePrefix, setInvoicePrefix] = useState("INV-");
  const [notifications, setNotifications] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleThemeChange = (e) => setTheme(e.target.value);
  const handleSave = () => alert("Settings Saved Successfully!");

  return (
    <div className="page">
      <h1>Settings</h1>

      {/* Business Info */}
      <div className="settings-section">
        <h2>Business Info</h2>
        <div className="form-group">
          <label>Business Name</label>
          <input value={businessName} onChange={(e) => setBusinessName(e.target.value)} />
        </div>
        <div className="form-group">
          <label>GST Number</label>
          <input value={gstNumber} onChange={(e) => setGstNumber(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Contact Number</label>
          <input value={contact} onChange={(e) => setContact(e.target.value)} maxLength={10} />
        </div>
        <div className="form-group">
          <label>Business Logo</label>
          <input type="file" accept="image/*" />
        </div>
      </div>

      {/* Theme & Appearance */}
      <div className="settings-section">
        <h2>Theme & Appearance</h2>
        <div className="form-group">
          <label>Select Theme</label>
          <select value={theme} onChange={handleThemeChange}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="teal">Teal</option>
            <option value="purple">Purple</option>
          </select>
        </div>
        <div className="form-group">
          <label>Currency</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
            <option value="₹">₹ INR</option>
            <option value="$">$ USD</option>
            <option value="€">€ EUR</option>
            <option value="£">£ GBP</option>
          </select>
        </div>
        <div className="form-group">
          <label>Invoice Prefix</label>
          <input value={invoicePrefix} onChange={(e) => setInvoicePrefix(e.target.value)} />
        </div>
        <div className="form-group toggle-group">
          <label>
            <input
              type="checkbox"
              checked={sidebarCollapsed}
              onChange={() => setSidebarCollapsed(!sidebarCollapsed)}
            />
            Collapse Sidebar
          </label>
        </div>
      </div>

      {/* Notifications */}
      <div className="settings-section">
        <h2>Notifications</h2>
        <div className="form-group toggle-group">
          <label>
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
            />
            Enable Notifications
          </label>
        </div>
      </div>

      {/* Security */}
      <div className="settings-section">
        <h2>Security</h2>
        <div className="form-group">
          <label>Change Password</label>
          <input type="password" placeholder="Enter new password" />
        </div>
        <button className="save-btn" onClick={handleSave}>
          Save Settings
        </button>
      </div>
    </div>
  );
}

export default Settings;
