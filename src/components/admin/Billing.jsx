import React from 'react';
import './styles/Billing.css';
import { Download, MoreVertical, FileText, CreditCard } from 'lucide-react';

const Billing = () => {
  const invoices = [
    { id: 'INV-2023-001', client: 'Sarah Johnson', project: 'Living Room Redesign', date: 'Oct 15, 2023', amount: '$2,500.00', status: 'Paid' },
    { id: 'INV-2023-002', client: 'Michael Chen', project: 'Kitchen Renovation', date: 'Oct 20, 2023', amount: '$5,750.00', status: 'Pending' },
    { id: 'INV-2023-003', client: 'Emma Thompson', project: 'Office Redesign', date: 'Oct 25, 2023', amount: '$1,800.00', status: 'Overdue' },
    { id: 'INV-2023-004', client: 'David Wilson', project: 'Bedroom Update', date: 'Nov 1, 2023', amount: '$3,200.00', status: 'Paid' },
  ];

  const getStatusBadge = (status) => {
    const map = {
      Paid: 'paid',
      Pending: 'pending',
      Overdue: 'overdue',
    };
    return <span className={`status-badge ${map[status]}`}>{status}</span>;
  };

  return (
    <div className="billing-container" style={{ padding: '20px', width: '100%' }}>
      <h1>Billing & Payments</h1>
      <p className="subtitle">Manage invoices, track payments, and monitor financial performance</p>

      <div className="summary-cards">
        <div className="card blue">
          <div className="card-content">
            <p>Total Revenue</p>
            <h2>$13,250</h2>
            <span>↑ 12% from last month</span>
          </div>
          <div className="card-icon"><CreditCard size={32} /></div>
        </div>
        <div className="card green">
          <div className="card-content">
            <p>Paid Invoices</p>
            <h2>$5,700</h2>
            <span>↑ 8% from last month</span>
          </div>
          <div className="card-icon"><CreditCard size={32} /></div>
        </div>
        <div className="card yellow">
          <div className="card-content">
            <p>Outstanding</p>
            <h2>$7,550</h2>
            <span>↓ 3 pending invoices</span>
          </div>
          <div className="card-icon"><FileText size={32} /></div>
        </div>
      </div>

      <div className="filter-bar">
        <input type="text" placeholder="Search invoices..." />
        <button className="filter-btn">Filter by Date</button>
      </div>

      <div className="tabs">
        <button className="active">All Invoices</button>
        <button>Paid</button>
        <button>Pending</button>
        <button>Overdue</button>
      </div>

      <table className="invoice-table">
        <thead>
          <tr>
            <th>Invoice #</th>
            <th>Client</th>
            <th>Project</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((invoice) => (
            <tr key={invoice.id}>
              <td>{invoice.id}</td>
              <td>{invoice.client}</td>
              <td>{invoice.project}</td>
              <td>{invoice.date}</td>
              <td>{invoice.amount}</td>
              <td>{getStatusBadge(invoice.status)}</td>
              <td className="actions">
                <FileText size={18} />
                <Download size={18} />
                <MoreVertical size={18} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="bottom-panels">
        <div className="revenue-breakdown">
          <h3>💡 Revenue Breakdown</h3>
          <ul>
            <li><span>Design Fees</span><div><div className="bar blue-bar" /><span>$6,250</span></div></li>
            <li><span>Materials</span><div><div className="bar purple-bar" /><span>$4,500</span></div></li>
            <li><span>Consultation</span><div><div className="bar green-bar" /><span>$1,500</span></div></li>
            <li><span>Other Services</span><div><div className="bar orange-bar" /><span>$1,000</span></div></li>
          </ul>
        </div>
        <div className="recent-transactions">
          <h3>🧾 Recent Transactions</h3>
          <ul>
            <li><strong>Sarah Johnson</strong><br /><small>Living Room Design – Initial Payment</small><span className="credit">+ $2,500</span></li>
            <li><strong>Modern Furniture Co.</strong><br /><small>Furniture Purchase</small><span className="debit">- $1,200</span></li>
            <li><strong>David Wilson</strong><br /><small>Bedroom Update – Final Payment</small><span className="credit">+ $3,200</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Billing;
