import React, { useState } from "react";
import "../styles/customers.css";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [totalPurchase, setTotalPurchase] = useState("");

  // Error messages
  const [errors, setErrors] = useState({});

  // Validate inputs using regex
  const validateInputs = () => {
    const nameRegex = /^[A-Za-z ]+$/;               // Only letters and spaces
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Valid email format
    const phoneRegex = /^[0-9]{10}$/;              // Exactly 10 digits
    const totalRegex = /^[0-9]+(\.[0-9]{1,2})?$/; // Positive number with max 2 decimals

    const newErrors = {};

    if (!nameRegex.test(name)) newErrors.name = "Only letters and spaces allowed!";
    if (!emailRegex.test(email)) newErrors.email = "Enter a valid email!";
    if (!phoneRegex.test(phone)) newErrors.phone = "Phone must be exactly 10 digits!";
    if (!totalRegex.test(totalPurchase)) newErrors.totalPurchase = "Enter a valid positive number!";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Add customer
  const addCustomer = () => {
    if (!validateInputs()) return;

    setCustomers([
      ...customers,
      { name, email, phone, totalPurchase: parseFloat(totalPurchase) },
    ]);

    setName("");
    setEmail("");
    setPhone("");
    setTotalPurchase("");
    setErrors({});
  };

  // Remove customer
  const removeCustomer = (index) => {
    setCustomers(customers.filter((_, i) => i !== index));
  };

  return (
    <div className="page">
      <h1>Customers</h1>

      <div className="customer-form">
        {/* Name input */}
        <div className="input-group">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        {/* Email input */}
        <div className="input-group">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        {/* Phone input */}
        <div className="input-group">
          <input
            type="text"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/, ""))} // only digits
            maxLength={10} // cannot type more than 10 digits
          />
          {errors.phone && <span className="error">{errors.phone}</span>}
        </div>

        {/* Total Purchase input */}
        <div className="input-group">
          <input
            type="number"
            placeholder="Total Purchase (₹)"
            value={totalPurchase}
            onChange={(e) => setTotalPurchase(e.target.value)}
          />
          {errors.totalPurchase && <span className="error">{errors.totalPurchase}</span>}
        </div>

        <button onClick={addCustomer}>Add Customer</button>
      </div>

      {/* Customers table */}
      <table className="customer-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Total Purchase (₹)</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((cust, idx) => (
            <tr key={idx}>
              <td>{idx + 1}</td>
              <td>{cust.name}</td>
              <td>{cust.email}</td>
              <td>{cust.phone}</td>
              <td>{cust.totalPurchase.toFixed(2)}</td>
              <td>
                <button className="remove-btn" onClick={() => removeCustomer(idx)}>
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Customers;
