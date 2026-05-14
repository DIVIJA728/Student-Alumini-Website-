import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, Tooltip, XAxis 
} from 'recharts';
import { 
  Briefcase, TrendingUp, IndianRupee, Users, ArrowRight, Download, 
  Activity, Building, ChevronRight, BarChart2, User, MapPin
} from 'lucide-react';
import './Dashboard.css';

// Mini Charts Data
const placementTrend = [
  { year: '2019', rate: 78 },
  { year: '2020', rate: 82 },
  { year: '2021', rate: 85 },
  { year: '2022', rate: 89 },
  { year: '2023', rate: 92 },
  { year: '2024', rate: 95 }
];

const industryData = [
  { name: 'Technology', value: 55 },
  { name: 'Hardware', value: 15 },
  { name: 'Finance', value: 15 },
  { name: 'Consulting', value: 15 }
];
const COLORS = ['#2563EB', '#60A5FA', '#93C5FD', '#1E40AF'];

const topCompanies = ['TCS', 'Infosys', 'Cognizant', 'Zoho', 'Amazon', 'Google'];

const Dashboard = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("Alumni User");
  const [counts, setCounts] = useState({ total: 0, students: 0, alumni: 0 });
  
  const [allValidUsers, setAllValidUsers] = useState([]);
  const [loadingAlumni, setLoadingAlumni] = useState(true);

  // Directory Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [deptTypeFilter, setDeptTypeFilter] = useState('All');
  const [courseFilter, setCourseFilter] = useState('All');
  const [yearFilter, setYearFilter] = useState('All');

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      setUserName(JSON.parse(userStr).name || 'Alumni');
    }

    const fetchAlumni = () => {
      setTimeout(() => {
        try {
          const profilesObj = JSON.parse(localStorage.getItem('mockProfiles') || '{}');
          const allProfiles = Object.values(profilesObj);

          const validUsers = allProfiles.filter(u => u.role === 'alumni' || u.role === 'student');
          
          setCounts({
             total: validUsers.length,
             students: validUsers.filter(u => u.role === 'student').length,
             alumni: validUsers.filter(u => u.role === 'alumni').length,
          });

          const mappedAlumni = validUsers.map((alumnus) => {
            const currentWork = (alumnus.workExperiences || []).find(w => w.current) || (alumnus.workExperiences || [])[0] || {};
            return {
              ...alumnus,
              currentWorkplace: currentWork,
              departmentType: alumnus.departmentType || 'Unknown',
              course: alumnus.course || 'Unknown'
            };
          });
          
          // Mount all records for the Directory Management map
          setAllValidUsers(mappedAlumni.reverse());
        } catch (err) {
          console.error("Failed to fetch alumni for dashboard");
          setAllValidUsers([]);
        } finally {
          setLoadingAlumni(false);
        }
      }, 500);
    };
    fetchAlumni();
  }, []);

  const directoryUsers = allValidUsers.filter(user => {
    const matchesSearch = user.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          user.currentWorkplace?.companyName?.toLowerCase().includes(searchTerm.toLowerCase());
                          
    const matchesYear = (yearFilter === 'All') || String(user.batchYear) === String(yearFilter);
    const matchesDeptType = deptTypeFilter === 'All' || user.departmentType === deptTypeFilter;
    const matchesCourse = courseFilter === 'All' || user.course === courseFilter;
    
    return matchesSearch && matchesYear && matchesDeptType && matchesCourse;
  });

  return (
    <div className="alumni-dashboard-wrapper">
      <div className="dashboard-container">
        
        {/* Welcome Header */}
        <header className="dash-header">
          <div>
            <h1 className="dash-greeting">Welcome back, {userName}!</h1>
            <p className="dash-subtitle">Here’s a quick overview of alumni performance.</p>
          </div>
          <div className="dash-quick-actions">
            <button className="btn-dash-primary" onClick={() => navigate('/reports')}>
              <BarChart2 size={18} /> View Full Reports
            </button>
            <button className="btn-dash-secondary">
              <Download size={18} /> Download
            </button>
          </div>
        </header>

        {/* Quick Insights Banner */}
        <div className="dash-insights-banner">
          <div className="insight-badge light-blue-bg">
            <Activity size={18} className="text-primary-blue" />
            <span><strong>CSE</strong> holds the highest placement record this year.</span>
          </div>
          <div className="insight-badge light-green-bg">
            <TrendingUp size={18} className="text-primary-green" />
            <span>Average salary increased by <strong>15%</strong> across all branches.</span>
          </div>
        </div>

        {/* KPI Summary Cards */}
        <div className="dash-kpi-grid">
          <div className="dash-kpi-card">
            <div className="kpi-icon-box bg-blue-light text-primary-blue">
              <Users size={24} />
            </div>
            <div className="kpi-info">
              <h3>{counts.students}</h3>
              <p>Total Students</p>
            </div>
          </div>
          
          <div className="dash-kpi-card">
            <div className="kpi-icon-box bg-green-light text-primary-green">
              <Briefcase size={24} />
            </div>
            <div className="kpi-info">
              <h3>{counts.alumni}</h3>
              <p>Total Alumni</p>
            </div>
          </div>

          <div className="dash-kpi-card">
            <div className="kpi-icon-box bg-purple-light text-purple-600">
              <Activity size={24} />
            </div>
            <div className="kpi-info">
              <h3>{counts.total}</h3>
              <p>Total Reports (Students + Alumni)</p>
            </div>
          </div>
        </div>

        {/* Middle Section: Mini Charts & Top Companies */}
        <div className="dash-middle-grid">
          
          {/* Mini Line Chart */}
          <div className="dash-card">
            <div className="dash-card-header">
              <h2>Placement Trend</h2>
              <Link to="/reports" className="link-soft">View details</Link>
            </div>
            <div className="mini-chart-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={placementTrend}>
                  <XAxis dataKey="year" hide />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB' }} />
                  <Line type="monotone" dataKey="rate" stroke="#2563EB" strokeWidth={3} dot={{r: 3}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Mini Donut Chart */}
          <div className="dash-card">
            <div className="dash-card-header">
              <h2>Industry Split</h2>
              <Link to="/reports" className="link-soft">View detailed</Link>
            </div>
            <div className="mini-chart-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={industryData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={2} dataKey="value">
                    {industryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Companies List */}
          <div className="dash-card">
            <div className="dash-card-header">
              <h2>Top Recruiters</h2>
            </div>
            <div className="mini-companies-list mt-4">
              {topCompanies.map((comp, idx) => (
                <div key={idx} className="mini-company-item">
                  <Building size={16} className="text-gray-400" />
                  <span>{comp}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Section: Directory Management */}
        <div className="dash-card mt-6">
          <div className="dash-card-header mb-4 flex justify-between items-center">
            <h2>Directory Management</h2>
          </div>
          
          <div className="filters-container mt-2 mb-6 p-4 rounded-xl flex gap-4 flex-wrap" style={{backgroundColor: '#FDF2F8', border: '1px solid #FCE7F3'}}>
            <div className="search-box flex-1 min-w-[200px]" style={{position: 'relative'}}>
              <input 
                type="text" 
                placeholder="Search name or company..." 
                className="input-field w-full"
                style={{paddingLeft: '12px', boxSizing: 'border-box'}}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="filter-dropdown">
              <select className="input-field bg-white" value={yearFilter} onChange={(e) => setYearFilter(e.target.value)}>
                <option value="All">All Batch Years</option>
                {Array.from({length: 40}, (_, i) => new Date().getFullYear() - i).map(year => (
                  <option key={year} value={year.toString()}>{year}</option>
                ))}
              </select>
            </div>
            
            <div className="filter-dropdown">
              <select className="input-field bg-white" value={deptTypeFilter} onChange={(e) => { setDeptTypeFilter(e.target.value); setCourseFilter('All'); }}>
                <option value="All">All Departments</option>
                <option value="BE">BE</option>
                <option value="BSc">BSc</option>
              </select>
            </div>

            <div className="filter-dropdown">
              <select className="input-field bg-white" value={courseFilter} onChange={(e) => setCourseFilter(e.target.value)} disabled={deptTypeFilter === 'All'} style={deptTypeFilter === 'All' ? {opacity: 0.5} : {}}>
                <option value="All">All Courses</option>
                {deptTypeFilter === 'BE' && ['CSE', 'IT', 'EEE', 'ECE', 'MECH', 'CIVIL'].map(c => <option key={c} value={c}>{c}</option>)}
                {deptTypeFilter === 'BSc' && ['IS', 'CSD', 'SS'].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          
          <div className="directory-list-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
            {loadingAlumni ? (
               <div className="text-gray-400 p-4 font-medium text-center w-full col-span-full">Loading directory...</div>
            ) : directoryUsers.length > 0 ? (
               directoryUsers.map((alumni, index) => (
                <div key={alumni._id || index} className="user-dir-card bg-white p-5 rounded-xl border border-gray-200 hover:border-pink-300 transition-all shadow-sm flex flex-col gap-3">
                   
                   <div className="flex items-center gap-4 border-b border-gray-100 pb-3">
                     <div className="font-bold text-xl text-white w-12 h-12 flex items-center justify-center rounded-full" style={{background: 'linear-gradient(135deg, #ff2a85, #ff6eb4)'}}>
                         {alumni.name ? alumni.name.charAt(0).toUpperCase() : 'U'}
                     </div>
                     <div>
                       <h4 className="font-bold text-gray-800 text-lg mb-0">{alumni.name}</h4>
                       <span className="text-xs font-semibold px-2 py-1 bg-pink-50 text-pink-600 rounded-md inline-block mt-1">
                          {alumni.role === 'student' ? 'Student' : 'Alumni'}
                       </span>
                     </div>
                   </div>

                   <div className="flex flex-col gap-2 mt-1">
                      <p className="text-sm font-medium text-gray-700 m-0">
                         {alumni.departmentType || 'N/A'} - {alumni.course || 'N/A'} <span className="text-gray-500"> (Batch: {alumni.batchYear || 'N/A'})</span>
                      </p>
                      
                      <p className="text-sm text-gray-600 flex items-center gap-2 m-0 bg-gray-50 p-2 rounded-lg border border-gray-100">
                        <Briefcase size={14} className="text-gray-400 min-w-max" />
                        {alumni.currentWorkplace?.role ? (
                            <span className="truncate">{alumni.currentWorkplace.role} • {alumni.currentWorkplace.companyName}</span>
                        ) : (
                            <span className="italic text-gray-400">Not currently employed</span>
                        )}
                      </p>
                   </div>

                   <button className="mt-2 w-full py-2 bg-pink-50 hover:bg-pink-100 text-pink-600 font-semibold rounded-lg border border-pink-100 transition-colors" title="View Profile" onClick={() => navigate(`/user/${alumni._id}`)}>
                     View Full Profile
                   </button>
                </div>
              ))
            ) : (
               <div className="text-gray-500 p-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-300 w-full" style={{gridColumn: '1 / -1'}}>
                  <Users size={48} className="mx-auto mb-4 text-gray-300" />
                  <p className="font-medium text-lg text-gray-700">No student or alumni records available</p>
                  <p className="text-sm text-gray-500 mt-1">Try adjusting your filters or search terms.</p>
               </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
