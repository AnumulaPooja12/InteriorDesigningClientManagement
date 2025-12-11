import React, { useState } from 'react';
import {
  Mail,
  Phone,
  Calendar,
  MoreVertical,
  UserPlus,
  Filter,
} from 'lucide-react';
import './styles/TeamManagement.css';

const initialMembers = [
  {
    name: 'Michael Chen',
    role: 'Senior Interior Designer',
    email: 'michael@example.com',
    phone: '(555) 123-4567',
    projects: 4,
    status: 'Busy',
  },
  {
    name: 'Emma Thompson',
    role: 'Interior Designer',
    email: 'emma@example.com',
    phone: '(555) 987-6543',
    projects: 2,
    status: 'Available',
  },
  {
    name: 'Jennifer Lee',
    role: 'Senior Interior Designer',
    email: 'jennifer@example.com',
    phone: '(555) 234-5678',
    projects: 3,
    status: 'Busy',
  },
  {
    name: 'David Wilson',
    role: 'Junior Designer',
    email: 'david@example.com',
    phone: '(555) 876-5432',
    projects: 1,
    status: 'Available',
  },
];

const TeamManagement = () => {
  const [members, setMembers] = useState(initialMembers);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const handleSearch = (e) => setSearch(e.target.value);
  const handleStatusChange = (status) => setFilterStatus(status);

  const filteredMembers = members.filter((member) => {
    const matchStatus =
      filterStatus === 'All' || member.status === filterStatus;
    const matchSearch = member.name.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="p-6 w-full">
      <div className="team-header mb-6">
        <h1 className="text-2xl font-bold">Team Management</h1>
        <p className="text-gray-600">Organize your design team and manage project assignments</p>
      </div>

      <div className="team-controls flex flex-wrap items-center gap-4 mb-6">
        <input
          type="text"
          placeholder="Search team members..."
          value={search}
          onChange={handleSearch}
          className="border p-2 rounded w-full max-w-sm"
        />
        <button className="flex items-center gap-2 border px-4 py-2 rounded bg-gray-100 text-gray-700 hover:bg-gray-200">
          <Filter size={16} /> Filter by Role
        </button>
        <button className="flex items-center gap-2 border px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">
          <UserPlus size={16} /> Add Team Member
        </button>
      </div>

      <div className="status-tabs flex gap-4 mb-4">
        {['All', 'Available', 'Busy'].map((status) => (
          <button
            key={status}
            className={`px-4 py-2 rounded ${
              filterStatus === status
                ? 'bg-black text-white'
                : 'bg-gray-100 text-gray-700'
            }`}
            onClick={() => handleStatusChange(status)}
          >
            {status} Members
          </button>
        ))}
      </div>

      <div className="overflow-auto rounded-lg shadow border mb-8">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-4 py-2">Name</th>
              <th className="text-left px-4 py-2">Role</th>
              <th className="text-left px-4 py-2">Email</th>
              <th className="text-left px-4 py-2">Phone</th>
              <th className="text-left px-4 py-2">Projects</th>
              <th className="text-left px-4 py-2">Availability</th>
              <th className="text-left px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredMembers.map((member, index) => (
              <tr key={index} className="border-t">
                <td className="px-4 py-2">👩‍🎨 {member.name}</td>
                <td className="px-4 py-2">{member.role}</td>
                <td className="px-4 py-2">{member.email}</td>
                <td className="px-4 py-2">{member.phone}</td>
                <td className="px-4 py-2">{member.projects}</td>
                <td className="px-4 py-2">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      member.status === 'Busy'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-green-100 text-green-700'
                    }`}
                  >
                    {member.status}
                  </span>
                </td>
                <td className="px-4 py-2 flex gap-2 items-center text-gray-600">
                  <Mail size={16} />
                  <Phone size={16} />
                  <Calendar size={16} />
                  <MoreVertical size={16} />
                </td>
              </tr>
            ))}
            {filteredMembers.length === 0 && (
              <tr>
                <td className="px-4 py-2" colSpan="7">
                  No matching team members found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold mb-2">📁 Project Assignments</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>Modern Living Room Redesign</li>
            <li>Office Workspace Planning</li>
            <li>Kitchen Renovation</li>
          </ul>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold mb-2">📊 Team Breakdown</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>Senior Designers: 2</li>
            <li>Interior Designers: 1</li>
            <li>Junior Designers: 1</li>
          </ul>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold mb-2">📈 Workload Report</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>👨‍🎨 Michael Chen — 4 Projects</li>
            <li>👩‍🎨 Jennifer Lee — 3 Projects</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TeamManagement;
