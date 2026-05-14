import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, Line
} from 'recharts';
import { 
  Users, TrendingUp, Briefcase, Award, Download, Search, Filter, 
  MapPin, Activity, Building, ExternalLink, IndianRupee,
  LayoutDashboard, Home, PieChart as PieIcon, Bell, FileText
} from 'lucide-react';
import './Reports.css';
import './Staff.css';

// Mock Data for Charts and Analytics
const industryData = [
  { name: 'Technology', value: 55 },
  { name: 'Core Engineering', value: 15 },
  { name: 'Finance / FinTech', value: 15 },
  { name: 'Consulting', value: 10 },
  { name: 'E-commerce', value: 5 }
];

// Super Pink Array
const COLORS = ['#2563EB', '#1D4ED8', '#60A5FA', '#3B82F6', '#E2E8F0'];

const placementTrends = [
  { year: '2019', rate: 78, salary: 6.5 },
  { year: '2020', rate: 82, salary: 7.0 },
  { year: '2021', rate: 85, salary: 8.5 },
  { year: '2022', rate: 89, salary: 9.5 },
  { year: '2023', rate: 92, salary: 11.0 },
  { year: '2024', rate: 95, salary: 12.5 }
];

const topCompanies = [
  { name: 'TCS', count: 350, logo: 'T' },
  { name: 'Infosys', count: 280, logo: 'I' },
  { name: 'Cognizant', count: 245, logo: 'C' },
  { name: 'Zoho', count: 150, logo: 'Z' },
  { name: 'Amazon', count: 85, logo: 'A' },
];

const deptPlacement = [
  { dept: 'CSE', percentage: 98 },
  { dept: 'IT', percentage: 95 },
  { dept: 'ECE', percentage: 88 },
  { dept: 'EEE', percentage: 82 },
  { dept: 'MECH', percentage: 75 },
  { dept: 'CIVIL', percentage: 68 }
];

const Reports = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [yearFilter, setYearFilter] = useState('All');
  const [deptTypeFilter, setDeptTypeFilter] = useState('All');
  const [courseFilter, setCourseFilter] = useState('All');

  const [isExporting, setIsExporting] = useState(false);
  const reportRef = useRef(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchTopAlumni = () => {
      setTimeout(() => {
        try {
          const profilesObj = JSON.parse(localStorage.getItem('mockProfiles') || '{}');
          const allProfiles = Object.values(profilesObj);

          // We want to display all valid users (excluding staff) mapped with their current work
          const mappedAlumni = allProfiles.filter(u => u.role === 'student' || u.role === 'alumni').map((alumnus) => {
            const currentWork = (alumnus.workExperiences || []).find(w => w.current) || (alumnus.workExperiences || [])[0] || {};
            return {
              ...alumnus,
              currentWorkplace: currentWork,
              workExperiences: alumnus.workExperiences || [],
              departmentType: alumnus.departmentType || 'Unknown',
              course: alumnus.course || 'Unknown',
              batchYear: alumnus.batchYear || 'Unknown'
            };
          });

          setUsers(mappedAlumni);
        } catch (err) {
          console.error("Failed to fetch alumni for reports");
          setUsers([]);
        } finally {
          setLoading(false);
        }
      }, 500);
    };
    fetchTopAlumni();
  }, []);

  const filteredUsers = users.filter(user => {
    const matchesRole = roleFilter === 'All' || user.role === roleFilter;

    const matchesSearch = user.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          user.currentWorkplace?.companyName?.toLowerCase().includes(searchTerm.toLowerCase());
                          
    let matchesYear = (yearFilter === 'All');
    if (!matchesYear) {
      if (user.workExperiences && Array.isArray(user.workExperiences)) {
        matchesYear = user.workExperiences.some(we => String(we.joiningYear) === String(yearFilter));
      }
    }
    
    const matchesDeptType = deptTypeFilter === 'All' || user.departmentType === deptTypeFilter;
    const matchesCourse = courseFilter === 'All' || user.course === courseFilter;
    
    return matchesRole && matchesSearch && matchesYear && matchesDeptType && matchesCourse;
  });

  const handleDownloadCSV = () => {
    if (!users.length) return;
    const headers = ['Name', 'Role', 'Department', 'Batch', 'Company', 'Status'];
    const csvContent = [
      headers.join(','),
      ...filteredUsers.map(u => [
        `"${u.name || ''}"`,
        `"${u.role || ''}"`,
        `"${u.departmentType || ''} - ${u.course || ''}"`,
        `"${u.batchYear || ''}"`,
        `"${u.currentWorkplace?.companyName || 'N/A'}"`,
        `"Active"`
      ].join(','))
    ].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'alumni_report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportPDF = async () => {
    if (!reportRef.current) return;
    setIsExporting(true);
    try {
      const element = reportRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#F8FAFC'
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save('alumni_report.pdf');
    } catch (error) {
      console.error('PDF generation failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const user = JSON.parse(localStorage.getItem('user'));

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
          {user?.role === 'staff' && (
            <div className="nav-item" onClick={() => navigate('/staff')}><LayoutDashboard size={20} /> Dashboard</div>
          )}
          <div className="nav-item active"><PieIcon size={20} /> Reports</div>
        </div>
        <div className="sidebar-footer">
          <div className="nav-item" onClick={handleExitToApp}><Home size={20} /> Return to App</div>
        </div>
      </aside>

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

        <div className="reports-dashboard staff-content-padding" ref={reportRef}>

      {/* Header Section */}
      <div className="dashboard-header-container">
        <div className="dashboard-title-area">
          <h1 className="dashboard-heading">Alumni Performance & Reports</h1>
          <p className="dashboard-subtitle">
            Insights on alumni placements and career growth.
          </p>
        </div>
        <div className="dashboard-actions">
          <button className="btn-export secondary" onClick={handleDownloadCSV}>
            <Download size={18} /> Download CSV
          </button>
          <button className="btn-export" onClick={handleExportPDF} disabled={isExporting}>
            <Download size={18} /> {isExporting ? 'Generating...' : 'Export PDF'}
          </button>
        </div>
      </div>

      {/* Analytics Insights Banner (Trends) */}
      <div className="insights-banner">
        <div className="insight-item light-blue">
          <Activity size={20} className="insight-icon blue-icon" />
          <span>Highest placements from <strong>CSE department</strong> (98%).</span>
        </div>
        <div className="insight-item light-green">
          <TrendingUp size={20} className="insight-icon green-icon" />
          <span>Average salary increased by <strong>15%</strong> since last year.</span>
        </div>
      </div>

      {/* KPI Cards / Top Section */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon-wrapper bg-green-light">
            <Briefcase className="kpi-icon text-green" />
          </div>
          <div className="kpi-info flex-1">
            <h3 className="kpi-value">95% <span className="kpi-trend up">+5%</span></h3>
            <p className="kpi-label">Placement Rate</p>
          </div>
        </div>
        
        <div className="kpi-card">
          <div className="kpi-icon-wrapper bg-blue-light">
            <IndianRupee className="kpi-icon text-blue" />
          </div>
          <div className="kpi-info flex-1">
            <h3 className="kpi-value">₹12.5 <span className="text-sm font-medium ml-1 mt-1 text-gray-500" style={{fontSize: '14px', marginLeft: '4px'}}>LPA</span> <span className="kpi-trend up ml-2">+15%</span></h3>
            <p className="kpi-label">Average Salary</p>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon-wrapper bg-blue-light">
            <Users className="kpi-icon text-blue" />
          </div>
          <div className="kpi-info flex-1">
            <h3 className="kpi-value">15,000+</h3>
            <p className="kpi-label">Total Alumni Count</p>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="charts-grid mt-8">
        {/* Combo Chart for Placement Trends and Salary */}
        <div className="chart-card full-width">
          <h3 className="chart-title">Placement Trends over the years</h3>
          <div className="chart-wrapper" style={{ height: '320px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={placementTrends} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSalary" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F8FAFC" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#F8FAFC" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="year" tickLine={false} axisLine={false} tick={{fill: '#475569'}} />
                <YAxis yAxisId="left" tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} tick={{fill: '#475569'}} />
                <YAxis yAxisId="right" orientation="right" tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v}L`} tick={{fill: '#475569'}} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #E5E7EB', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }} />
                <Area yAxisId="right" type="monotone" dataKey="salary" name="Avg Salary (LPA)" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorSalary)" />
                <Line yAxisId="left" type="monotone" dataKey="rate" name="Placement Rate (%)" stroke="#3B82F6" strokeWidth={3} dot={{r: 4}} />
                <Legend iconType="circle" wrapperStyle={{color: '#475569'}} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card">
          <h3 className="chart-title">Department-wise Placement Percentage</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptPlacement} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="dept" axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: 500, fill: '#475569'}} />
                <YAxis tickFormatter={(v) => `${v}%`} axisLine={false} tickLine={false} tick={{fill: '#475569'}} />
                <Tooltip cursor={{fill: 'rgba(37,99,235,0.02)'}} contentStyle={{ borderRadius: '12px', border: '1px solid #E5E7EB', boxShadow: '0 2px 4px rgba(0,0,0,0.03)' }} />
                <Bar dataKey="percentage" name="Placement Rate" fill="#1D4ED8" radius={[4, 4, 0, 0]} barSize={40}>
                  {deptPlacement.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card">
          <h3 className="chart-title">Industry Distribution</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={industryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {industryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #E5E7EB', boxShadow: '0 2px 4px rgba(0,0,0,0.03)' }} />
                <Legend layout="horizontal" verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{color: '#475569'}} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="content-grid mt-8" style={{ gridTemplateColumns: '1fr' }}>
        {/* Top Companies Section */}
        <div className="chart-card w-full mb-10">
          <h3 className="section-heading" style={{marginBottom: '1rem', color: '#111827'}}>
            <Building size={24} style={{color: '#60A5FA', marginRight: '8px'}} /> Top Companies Placements
          </h3>
          <div className="grid grid-3 gap-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {topCompanies.map((company, i) => (
              <div key={i} className="company-row">
                <div className="company-logo-circle">{company.logo}</div>
                <div className="company-details">
                  <span className="company-name">{company.name}</span>
                  <span className="company-count">{company.count} Alumni Placed</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alumni Spotlight with Filters */}
      <div className="spotlight-section">
        <div className="spotlight-header">
          <h2 className="section-title">Alumni Spotlight</h2>
          
          <div className="filters-container">
            <div className="search-box">
              <Search className="search-icon" size={18} />
              <input 
                type="text" 
                placeholder="Search name or company..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="filter-dropdown">
              <Filter className="filter-icon" size={16} />
              <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
                <option value="All">All Roles</option>
                <option value="student">Students Only</option>
                <option value="alumni">Alumni Only</option>
              </select>
            </div>

            <div className="filter-dropdown">
              <Filter className="filter-icon" size={16} />
              <select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)}>
                <option value="All">All Joining Years</option>
                {Array.from({length: 40}, (_, i) => new Date().getFullYear() - i).map(year => (
                  <option key={year} value={year.toString()}>{year}</option>
                ))}
              </select>
            </div>
            
            <div className="filter-dropdown">
              <Filter className="filter-icon" size={16} />
              <select value={deptTypeFilter} onChange={(e) => { setDeptTypeFilter(e.target.value); setCourseFilter('All'); }}>
                <option value="All">All Dept Types</option>
                <option value="BE">BE</option>
                <option value="BSc">BSc</option>
              </select>
            </div>

            <div className="filter-dropdown">
              <Filter className="filter-icon" size={16} />
              <select value={courseFilter} onChange={(e) => setCourseFilter(e.target.value)} disabled={deptTypeFilter === 'All'} style={deptTypeFilter === 'All' ? {opacity: 0.5, cursor: 'not-allowed'} : {}}>
                <option value="All">All Courses</option>
                {deptTypeFilter === 'BE' && ['CSE', 'IT', 'EEE', 'ECE', 'MECH', 'CIVIL'].map(c => <option key={c} value={c}>{c}</option>)}
                {deptTypeFilter === 'BSc' && ['IS', 'CSD', 'SS'].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="loading-skeleton-grid" style={{minHeight: '200px'}}></div>
        ) : (
          <div className="alumni-grid">
            {filteredUsers.length > 0 ? filteredUsers.map((alumnus, index) => (
              <div key={alumnus._id || index} className="alumni-profile-card">
                <div className="profile-header">
                  <div className="profile-avatar">{alumnus.name?.charAt(0).toUpperCase()}</div>
                  <div className="profile-titles">
                    <h3>{alumnus.name}</h3>
                    <p className="role">{alumnus.currentWorkplace?.role || alumnus.roleTitle || 'Professional'}</p>
                    <p className="company"><Building size={12} className="inline-mr" /> {alumnus.currentWorkplace?.companyName || 'Top Leading Corp'}</p>
                  </div>
                </div>
                <div className="profile-footer">
                  <span className="badge"><Award size={12} /> {alumnus.departmentType ? `${alumnus.departmentType} - ${alumnus.course}` : 'General'}</span>
                  <span className="badge"><MapPin size={12} /> {alumnus.currentWorkplace?.location || 'India'}</span>
                </div>
                <div style={{display: 'flex', gap: '8px', padding: '0 1.5rem 1.5rem'}}>
                   <button className="view-profile-btn" style={{flex: 1}}>
                     View Profile <ExternalLink size={14} />
                   </button>
                   {alumnus.resumeUrl && (
                     <a 
                       href={`http://localhost:5000${alumnus.resumeUrl}`}
                       target="_blank"
                       rel="noreferrer"
                       className="view-profile-btn"
                       style={{flex: 1, textDecoration: 'none', background: '#ff2a85', color: 'white', border: 'none'}}
                       title="View Resume"
                     >
                       Resume <FileText size={14} />
                     </a>
                   )}
                </div>
              </div>
            )) : (
              <div className="no-results" style={{textAlign: 'center', padding: '3rem', color: '#475569'}}>
                <Users size={48} style={{margin: '0 auto 1rem'}} />
                <p>No alumni matched your filters. Adjust the graduation year or search parameters.</p>
              </div>
            )}
          </div>
        )}
      </div>

        </div>
      </main>
    </div>
  );
};

export default Reports;
