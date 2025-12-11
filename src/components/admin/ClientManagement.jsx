import React, { useState } from "react";
import './styles/ClientManagement.css';
import { FaEnvelope, FaPhone, FaCalendarAlt, FaEllipsisV, FaUserPlus } from "react-icons/fa";

const ClientManagement = () => {
  const allClients = [
    {
      name: "Sarah Johnson",
      email: "sarah@example.com",
      phone: "(555) 123-4567",
      project: "Living Room Redesign",
      lastContact: "2 days ago",
      status: "active",
    },
    {
      name: "Michael Chen",
      email: "michael@example.com",
      phone: "(555) 987-6543",
      project: "Kitchen Renovation",
      lastContact: "1 week ago",
      status: "inactive",
    },
    {
      name: "Emma Thompson",
      email: "emma@example.com",
      phone: "(555) 234-5678",
      project: "Office Redesign",
      lastContact: "3 days ago",
      status: "active",
    },
    {
      name: "David Wilson",
      email: "david@example.com",
      phone: "(555) 876-5432",
      project: "Bedroom Update",
      lastContact: "Today",
      status: "inactive",
    },
  ];

  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const filteredClients = allClients.filter((client) => {
    const matchesSearch =
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.project.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTab =
      activeTab === "all" || client.status === activeTab;

    return matchesSearch && matchesTab;
  });

  return (
    <div className="client-management-wrapper" style={{ padding: '20px', width: '100%' }}>
      <div className="client-management-header">
        <div>
          <h1>Client Management</h1>
          <p>Manage and overview all your client relationships</p>
        </div>
        <button className="add-client-button">
          <FaUserPlus /> Add New Client
        </button>
      </div>

      <div className="client-controls">
        <input
          type="text"
          placeholder="Search clients..."
          className="client-search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button className="filter-button">Filters</button>
      </div>

      <div className="client-tabs">
        <button
          className={activeTab === "all" ? "active-tab" : ""}
          onClick={() => setActiveTab("all")}
        >
          All Clients
        </button>
        <button
          className={activeTab === "active" ? "active-tab" : ""}
          onClick={() => setActiveTab("active")}
        >
          Active
        </button>
        <button
          className={activeTab === "inactive" ? "active-tab" : ""}
          onClick={() => setActiveTab("inactive")}
        >
          Inactive
        </button>
      </div>

      <table className="client-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Project</th>
            <th>Last Contact</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredClients.length > 0 ? (
            filteredClients.map((client, index) => (
              <tr key={index}>
                <td>{client.name}</td>
                <td>{client.email}</td>
                <td>{client.phone}</td>
                <td>{client.project}</td>
                <td>{client.lastContact}</td>
                <td className="action-icons">
                  <FaEnvelope />
                  <FaPhone />
                  <FaCalendarAlt />
                  <FaEllipsisV />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center", padding: "1rem", color: "#6b7280" }}>
                No clients found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ClientManagement;
