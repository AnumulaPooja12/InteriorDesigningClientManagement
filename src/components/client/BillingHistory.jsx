import React from 'react';
import './styles/Billing.css';

const history = [
  {
    date: '2024-03-10',
    description: 'Payment for Living Room Redesign',
    amount: '$1,200.00',
  },
  {
    date: '2024-02-05',
    description: 'Payment for Kitchen Renovation',
    amount: '$800.00',
  },
];

const BillingHistory = () => {
  return (
    <div className="billing-section">
      <h2>Billing History</h2>
      <table className="billing-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Description</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {history.map((entry, index) => (
            <tr key={index}>
              <td>{entry.date}</td>
              <td>{entry.description}</td>
              <td>{entry.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BillingHistory;
