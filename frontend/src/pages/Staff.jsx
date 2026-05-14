import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import {
  LayoutDashboard, Users, UserCircle, Calendar, PieChart as PieIcon, Settings,
  Bell, Search, Plus, Eye, Edit2, Trash2, ChevronLeft, ChevronRight, Briefcase, Activity, Home
} from 'lucide-react';
import './Staff.css';

// Mock Analytics Data
const alumniGrowthData = [
  { year: '2019', alumni: 1200 },
  { year: '2020', alumni: 1450 },
  { year: '2021', alumni: 1800 },
  { year: '2022', alumni: 2300 },
  { year: '2023', alumni: 2800 },
  { year: '2024', alumni: 3500 },
];

const companyPlacementData = [
  { name: 'TCS', count: 320 },
  { name: 'Infosys', count: 280 },
  { name: 'Zoho', count: 210 },
  { name: 'Amazon', count: 90 },
];

const deptDistributionData = [
  { name: 'CSE', value: 45 },
  { name: 'IT', value: 25 },
  { name: 'ECE', value: 15 },
  { name: 'MECH', value: 10 },
  { name: 'CIVIL', value: 5 },
];

const PIE_COLORS = ['#2563EB', '#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE'];

const Staff = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('All');
  const [filterYear, setFilterYear] = useState('All');
  const [filterDept, setFilterDept] = useState('All');
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const navigate = useNavigate();

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      navigate('/login');
      return;
    }
    const userObj = JSON.parse(userStr);
    if (userObj.role !== 'staff') {
      navigate('/reports');
      return;
    }
    fetchUsers();
  }, [navigate]);

  const fetchUsers = () => {
    setLoading(true);
    setTimeout(() => {
      try {
        const profilesObj = JSON.parse(localStorage.getItem('mockProfiles') || '{}');
        const allProfiles = Object.values(profilesObj);

        const mapped = allProfiles
          .filter(u => u.role === 'student' || u.role === 'alumni')
          .map(u => {
             const currentWork = (u.workExperiences || []).find(w => w.current) || (u.workExperiences || [])[0] || {};
             return {
               ...u,
               company: currentWork.companyName || '-',
               status: 'Active'
             };
          });
        setUsers(mapped);
      } catch (err) {
        console.error('Failed to fetch local data', err);
        setUsers([]);
      } finally {
        setLoading(false);
      }
    }, 500);
  };

  const handleClear = () => {
    setSearchTerm('');
    setFilterRole('All');
    setFilterYear('All');
    setFilterDept('All');
    setCurrentPage(1);
  };

  // Filter Logic
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.departmentType?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.course?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.company?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'All' || user.role === filterRole;
    const matchesYear = filterYear === 'All' || String(user.batchYear) === String(filterYear);
    const matchesDept = filterDept === 'All' || user.departmentType === filterDept;
    
    return matchesSearch && matchesRole && matchesYear && matchesDept;
  });

  // Pagination Logic
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const currentData = filteredUsers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleExitToApp = () => {
    navigate('/');
  }

  return (
    <div className="staff-admin-wrapper">
      {/* Left Sidebar */}
      <aside className="staff-sidebar">
        <div className="sidebar-brand">
          <span className="brand-blue">KEC</span> AlumniHub
        </div>
        <div className="sidebar-nav">
          <div className="nav-item active" onClick={() => navigate('/staff')}><LayoutDashboard size={20} /> Dashboard</div>
          <div className="nav-item" onClick={() => navigate('/reports')}><PieIcon size={20} /> Reports</div>
        </div>
        <div className="sidebar-footer">
          <div className="nav-item" onClick={handleExitToApp}><Home size={20} /> Return to App</div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="staff-main-area">
        {/* Top Navbar */}
        <header className="staff-topbar">
          <div className="topbar-search">
             <Search size={18} className="search-icon" />
             <input type="text" placeholder="Global search..." />
          </div>
          <div className="topbar-right">
             <button className="notification-btn">
               <Bell size={20} />
               <span className="notification-dot"></span>
             </button>
             <div className="profile-dropdown">
               <div className="profile-img">AD</div>
               <div>
                  <div style={{fontSize: '0.9rem', fontWeight: 600, color: '#0F172A'}}>Admin Portal</div>
                  <div style={{fontSize: '0.8rem', color: '#475569'}}>Superadmin</div>
               </div>
             </div>
          </div>
        </header>

        {/* Scrollable Page Content */}
        <div className="staff-content-padding">
          
          {/* Header & Actions */}
          <div className="page-header-row">
            <div className="page-title">
              <h1>Admin Dashboard</h1>
              <p>Overview of network statistics and recent activities.</p>
            </div>
          </div>

          {/* 4 Summary Cards */}
          <div className="summary-cards-grid">
             <div className="summary-card">
                <div className="summary-icon-box icon-blue"><Users size={24} /></div>
                <div className="summary-info">
                  <h3>3,500</h3>
                  <p>Total Alumni</p>
                </div>
             </div>
             <div className="summary-card">
                <div className="summary-icon-box icon-purple"><UserCircle size={24} /></div>
                <div className="summary-info">
                  <h3>42</h3>
                  <p>Total Staff</p>
                </div>
             </div>
             <div className="summary-card">
                <div className="summary-icon-box icon-orange"><Calendar size={24} /></div>
                <div className="summary-info">
                  <h3>12</h3>
                  <p>Upcoming Events</p>
                </div>
             </div>
             <div className="summary-card">
                <div className="summary-icon-box icon-green"><Briefcase size={24} /></div>
                <div className="summary-info">
                  <h3>85+</h3>
                  <p>Hiring Companies</p>
                </div>
             </div>
          </div>

          {/* Analytics Graphs */}
          <div className="analytics-grid">
             {/* Line Chart */}
             <div className="chart-box">
                <h3 className="chart-header">Alumni Growth Timeline</h3>
                <div style={{height: 250}}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={alumniGrowthData} margin={{top: 5, right: 20, left: 0, bottom: 0}}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 12}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 12}} />
                      <Tooltip contentStyle={{borderRadius: '8px', border: '1px solid #E2E8F0', boxShadow: '0 4px 6px rgba(0,0,0,0.05)'}} />
                      <Line type="monotone" dataKey="alumni" stroke="#2563EB" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
             </div>

             <div className="chart-box">
                <h3 className="chart-header">Department Distribution</h3>
                <div style={{height: 250}}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={deptDistributionData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={2} dataKey="value">
                        {deptDistributionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{borderRadius: '8px', border: '1px solid #E2E8F0'}} />
                      <Legend verticalAlign="bottom" iconType="circle" wrapperStyle={{fontSize: '12px'}} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
             </div>

             <div className="chart-box">
                <h3 className="chart-header">Company Placements</h3>
                <div style={{height: 250}}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={companyPlacementData} margin={{top: 5, right: 0, left: -20, bottom: 0}}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 12}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 12}} />
                      <Tooltip cursor={{fill: 'rgba(37,99,235,0.02)'}} contentStyle={{borderRadius: '8px', border: '1px solid #E2E8F0'}} />
                      <Bar dataKey="count" fill="#2563EB" radius={[4, 4, 0, 0]} barSize={40}>
                         {companyPlacementData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                         ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
             </div>
          </div>

          {/* Main Table Content */}
          <h2 style={{fontSize: '1.25rem', fontWeight: 600, color: '#0F172A', marginBottom: '1rem'}}>Directory Management</h2>
          
          <div className="filters-bar">
             <div className="filter-input-pack">
               <Search size={16} className="pack-icon" />
               <input 
                 type="text" 
                 placeholder="Search name, dept..." 
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)} 
               />
             </div>
             
             <select className="filter-select" value={filterRole} onChange={(e) => setFilterRole(e.target.value)}>
               <option value="All">All Roles</option>
               <option value="alumni">Alumni</option>
               <option value="student">Student</option>
             </select>

             <select className="filter-select" value={filterYear} onChange={(e) => setFilterYear(e.target.value)}>
               <option value="All">All Batch Years</option>
               {Array.from({length: 40}, (_, i) => new Date().getFullYear() - i).map(y => (
                  <option key={y} value={y.toString()}>{y}</option>
               ))}
             </select>

             <select className="filter-select" value={filterDept} onChange={(e) => setFilterDept(e.target.value)}>
               <option value="All">All Departments</option>
               <option value="BE">BE</option>
               <option value="BSc">BSc</option>
             </select>

             <button className="btn-clear" onClick={handleClear}>Clear Filters</button>
          </div>

          <div className="data-table-container">
            <table className="staff-data-table">
              <thead>
                <tr>
                  <th>User Details</th>
                  <th>Role</th>
                  <th>Batch / Dept</th>
                  <th>Company</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="6" className="empty-state"><Activity className="animate-spin mb-2" /> Loading directory data...</td></tr>
                ) : currentData.length === 0 ? (
                  <tr><td colSpan="6" className="empty-state">No student or alumni records found.</td></tr>
                ) : (
                  currentData.map(user => (
                    <tr key={user._id}>
                      <td>
                        <div className="user-cell">
                           <div className="table-avatar">{user.name ? user.name.charAt(0).toUpperCase() : 'U'}</div>
                           <div className="user-name-blk">
                             <span className="main-name">{user.name}</span>
                             <span className="sub-email">{user.email || 'user@college.edu'}</span>
                           </div>
                        </div>
                      </td>
                      <td><span style={{textTransform: 'capitalize', fontWeight: 500}}>{user.role}</span></td>
                      <td>
                        <div className="user-name-blk">
                           <span className="main-name">{user.batchYear || '-'}</span>
                           <span className="sub-email">{user.departmentType || 'N/A'} - {user.course || 'N/A'}</span>
                        </div>
                      </td>
                      <td style={{fontWeight: 500}}>{user.company || '-'}</td>
                      <td>
                        <span className={`status-badge ${user.status === 'Active' ? 'status-active' : 'status-inactive'}`}>
                          {user.status || 'Active'}
                        </span>
                      </td>
                      <td>
                        <div className="action-cell">
                           <button className="action-btn view" onClick={() => navigate(`/user/${user._id}`)}><Eye size={16} /></button>
                           <button className="action-btn edit"><Edit2 size={16} /></button>
                           <button className="action-btn delete"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            {/* Pagination Controls */}
            {!loading && filteredUsers.length > 0 && (
              <div className="pagination-row">
                <div className="pagination-info">
                  Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredUsers.length)} of {filteredUsers.length} entries
                </div>
                <div className="pagination-controls">
                  <button 
                    className="page-btn" 
                    disabled={currentPage === 1} 
                    onClick={() => setCurrentPage(prev => prev - 1)}>
                      <ChevronLeft size={16} />
                  </button>
                  <button 
                    className="page-btn" 
                    disabled={currentPage === totalPages} 
                    onClick={() => setCurrentPage(prev => prev + 1)}>
                      <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
};

export default Staff;
