import React from 'react';
import './styles/Payments.css';

const Payments = () => {
  const paymentsData = [
    {
      date: 'Oct 15, 2023',
      description: 'Consultation Fee',
      amount: '$250.00',
      status: 'Paid',
    },
    {
      date: 'Sep 28, 2023',
      description: 'Initial Design Deposit',
      amount: '$1,500.00',
      status: 'Paid',
    },
    {
      date: 'Nov 10, 2023',
      description: 'Kitchen Design Phase 1',
      amount: '$800.00',
      status: 'Pending',
    },
  ];

  return (
    <div className="payment-history">
      <div className="payment-header">
        <h3>Payment History</h3>
        <button className="payment-button">Make Payment</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Description</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Receipt</th>
          </tr>
        </thead>
        <tbody>
          {paymentsData.map((payment, index) => (
            <tr key={index}>
              <td>{payment.date}</td>
              <td>{payment.description}</td>
              <td>{payment.amount}</td>
              <td>
                <span className={`status ${payment.status.toLowerCase()}`}>
                  {payment.status}
                </span>
              </td>
              <td><button className="view-receipt">View</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Payments;
