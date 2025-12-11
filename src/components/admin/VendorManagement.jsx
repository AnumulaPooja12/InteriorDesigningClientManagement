import React from 'react';
import './styles/VendorManagement.css';
import { FiMail, FiPhone, FiCopy, FiMoreHorizontal } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';

const vendors = [
  {
    name: 'Modern Furniture Co.',
    contact: 'John Smith',
    email: 'john@modernfurniture.com',
    category: 'Furniture',
    rating: 4.8,
  },
  {
    name: 'Premium Fabrics Inc.',
    contact: 'Linda Brooks',
    email: 'linda@premiumfabrics.com',
    category: 'Textiles',
    rating: 4.5,
  },
  {
    name: 'Elegant Lighting',
    contact: 'Robert Johnson',
    email: 'robert@elegantlighting.com',
    category: 'Lighting',
    rating: 4.2,
  },
  {
    name: 'Stone & Marble Supply',
    contact: 'Jennifer Lee',
    email: 'jennifer@stonemarble.com',
    category: 'Materials',
    rating: 4.7,
  },
];

const VendorManagement = () => {
  return (
    <div className="vendor-container">
      <div className="vendor-header">
        <h1>Vendor Management</h1>
        <p>Manage all supplier relationships and product sourcing</p>
        <div className="vendor-actions">
          <input type="text" placeholder="Search vendors…" className="vendor-search" />
          <button className="filter-btn">Filter by Category</button>
        </div>
        <div className="vendor-tabs">
          <button className="tab active">All Vendors</button>
          <button className="tab">Active</button>
          <button className="tab">Inactive</button>
        </div>
      </div>

      <table className="vendor-table">
        <thead>
          <tr>
            <th>Vendor Name</th>
            <th>Contact</th>
            <th>Email</th>
            <th>Category</th>
            <th>Rating</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {vendors.map((v, idx) => (
            <tr key={idx}>
              <td>{v.name}</td>
              <td>{v.contact}</td>
              <td>{v.email}</td>
              <td>{v.category}</td>
              <td><FaStar className="star" /> {v.rating}</td>
              <td className="action-icons">
                <FiMail />
                <FiPhone />
                <FiCopy />
                <FiMoreHorizontal />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="vendor-summary">
        <div className="card">
          <h3>📦 Recent Orders</h3>
          <p><strong>Modern Furniture Co.</strong><br />Dining Set - $3,200 <span className="status processing">Processing</span></p>
          <p><strong>Premium Fabrics Inc.</strong><br />Curtain Material - $850 <span className="status delivered">Delivered</span></p>
        </div>
        <div className="card">
          <h3>⭐ Top Rated Vendors</h3>
          <p><strong>Modern Furniture Co.</strong><br />Furniture – 4.8 ★</p>
          <p><strong>Stone & Marble Supply</strong><br />Materials – 4.7 ★</p>
        </div>
        <div className="card">
          <h3>📅 Upcoming Deliveries</h3>
          <p><strong>Premium Fabrics Inc.</strong><br />Nov 15, 2023 <button className="track-btn">Track</button></p>
          <p><strong>Elegant Lighting</strong><br />Nov 20, 2023 <button className="track-btn">Track</button></p>
        </div>
      </div>
    </div>
  );
};

export default VendorManagement;
