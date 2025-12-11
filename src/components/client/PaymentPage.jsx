import React from "react";
import { useLocation } from "react-router-dom";
import "./styles/PaymentPage.css";

const PaymentPage = () => {
  const location = useLocation();
  const invoice = location.state;

  if (!invoice) {
    return (
      <div className="payment-page">
        <h2>No invoice selected</h2>
        <p>Please return to the invoice page and select an invoice to pay.</p>
      </div>
    );
  }

  return (
    <div className="payment-page">
      <h2>Payment for {invoice.id}</h2>
      <div className="invoice-details">
        <p><strong>Project:</strong> {invoice.project}</p>
        <p><strong>Amount:</strong> {invoice.amount}</p>
        <p><strong>Due Date:</strong> {invoice.dueDate}</p>
      </div>

      <form className="payment-form">
        <label>
          Card Number:
          <input type="text" placeholder="1234 5678 9012 3456" required />
        </label>
        <label>
          Expiry Date:
          <input type="text" placeholder="MM/YY" required />
        </label>
        <label>
          CVV:
          <input type="text" placeholder="123" required />
        </label>
        <button type="submit">Submit Payment</button>
      </form>
    </div>
  );
};

export default PaymentPage;
