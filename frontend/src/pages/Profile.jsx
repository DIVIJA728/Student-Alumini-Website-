import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  Plus, Trash2, Briefcase, MapPin, Link as LinkIcon, Download, 
  Award, Calendar, ChevronRight, FileText, CheckCircle,
  Eye, TrendingUp, BarChart2, Edit3, X, Github, Linkedin, Camera
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import './Profile.css';

// Mock Analytics Data
const salaryGrowth = [
  { year: '2019', salary: 65 },
  { year: '2020', salary: 75 },
  { year: '2021', salary: 90 },
  { year: '2022', salary: 115 },
  { year: '2023', salary: 130 },
  { year: '2024', salary: 150 }
];

const skillsDistribution = [
  { name: 'React', level: 90 },
  { name: 'Node.js', level: 85 },
  { name: 'Python', level: 75 },
  { name: 'System Design', level: 80 },
  { name: 'AWS', level: 70 }
];

const Profile = () => {
  const [user, setUser] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [formData, setFormData] = useState({
     name: '', rollNo: '', mobileNo: '', departmentType: '', course: '', startYear: '', batchYear: '', bio: '', linkedIn: '', github: '',
     skills: [], workExperiences: [], resumeUrl: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = () => {
      setTimeout(() => {
        const userStr = localStorage.getItem('user');
        if (!userStr) { navigate('/login'); return; }
        const currentUser = JSON.parse(userStr);
        
        const profiles = JSON.parse(localStorage.getItem('mockProfiles') || '{}');
        let myProfile = profiles[currentUser.email];
        
        // Remove dummy data (Account-Based Data Fix)
        if (!myProfile) {
            myProfile = { 
                name: currentUser.name || '', email: currentUser.email, rollNo: '', mobileNo: '', 
                departmentType: '', course: '', startYear: '', batchYear: '', bio: '', linkedIn: '', github: '', 
                skills: [], workExperiences: [], resumeUrl: '' 
            };
            profiles[currentUser.email] = myProfile;
            localStorage.setItem('mockProfiles', JSON.stringify(profiles));
        }
        
        setUser(myProfile);
        setFormData({ ...myProfile, workExperiences: myProfile.workExperiences || [] });
        setLoading(false);
      }, 500);
    };
    fetchProfile();
  }, [navigate]);

  useEffect(() => {
    if (formData.departmentType && formData.startYear) {
      const year = parseInt(formData.startYear);
      let duration = 0;
      if (formData.departmentType === 'BSc') duration = 3;
      if (formData.departmentType === 'BE') duration = 4;
      
      const calcBatch = duration > 0 ? `${year}-${year + duration}` : '';
      if (formData.batchYear !== calcBatch) {
        setFormData(prev => ({ ...prev, batchYear: calcBatch }));
      }
    }
  }, [formData.departmentType, formData.startYear]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'departmentType') {
      setFormData({ ...formData, departmentType: value, course: '' });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleWorkExpChange = (index, field, value) => {
    const updated = [...(formData.workExperiences || [])];
    if(field === 'current' && value === true) {
        // Ensure only one company can be marked as current
        updated.forEach(w => w.current = false);
    }
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, workExperiences: updated });
  };

  const addWorkExp = () => {
    setFormData({ 
        ...formData, 
        workExperiences: [
            ...(formData.workExperiences || []), 
            { companyName: '', location: '', role: '', joiningYear: '', current: false }
        ] 
    });
  };

  const removeWorkExp = (index) => {
    const updated = (formData.workExperiences || []).filter((_, i) => i !== index);
    setFormData({ ...formData, workExperiences: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(formData.mobileNo && !/^\d{10}$/.test(formData.mobileNo)) {
      setError("Mobile number must be exactly 10 digits");
      return;
    }
    
    setSaving(true); setMessage(''); setError('');
    setTimeout(() => {
      setUser(formData);
      const profiles = JSON.parse(localStorage.getItem('mockProfiles') || '{}');
      profiles[formData.email] = formData; // Store specifically to this user
      localStorage.setItem('mockProfiles', JSON.stringify(profiles));
      
      setMessage('Profile updated successfully!');
      setTimeout(() => setIsEditMode(false), 1000);
      setSaving(false);
    }, 1000);
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("File size exceeds 5MB limit");
      return;
    }

    const token = localStorage.getItem('token');
    const formDataUpload = new FormData();
    formDataUpload.append('resume', file);

    try {
      const { data } = await axios.post('http://localhost:5000/api/users/resume', formDataUpload, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      const updatedUser = { ...user, resumeUrl: data.resumeUrl };
      setUser(updatedUser);
      setFormData(updatedUser);
      
      // Update local storage to persist change
      const profiles = JSON.parse(localStorage.getItem('mockProfiles') || '{}');
      profiles[updatedUser.email] = updatedUser;
      localStorage.setItem('mockProfiles', JSON.stringify(profiles));
      
      alert('Resume uploaded successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to upload resume');
    }
  };

  const calculateExperience = () => {
    if (!formData.workExperiences || formData.workExperiences.length === 0) return 0;
    let earliestYear = new Date().getFullYear();
    
    formData.workExperiences.forEach(pw => {
        if (pw.joiningYear && parseInt(pw.joiningYear) < earliestYear) earliestYear = parseInt(pw.joiningYear);
    });
    return Math.max(0, new Date().getFullYear() - earliestYear);
  };

  if (loading) return <div className="container mt-4 flex justify-center"><div className="loader"></div></div>;

  const currentWork = (formData.workExperiences || []).find(w => w.current) || (formData.workExperiences || [])[0] || {};
  const sortedExperiences = [...(formData.workExperiences || [])].sort((a,b) => (b.current ? 1 : 0) - (a.current ? 1 : 0));

  return (
    <div className="profile-dashboard-wrapper">
      <div className="profile-dash-header">
        <h1 className="heading-1 m-0">Alumni Dashboard</h1>
        <button className="btn btn-primary flex items-center gap-2" onClick={() => setIsEditMode(!isEditMode)}>
          {isEditMode ? <><Eye size={18} /> View Profile</> : <><Edit3 size={18} /> Edit Profile</>}
        </button>
      </div>

      {isEditMode ? (
        // ================= EDIT MODE =================
        <div className="card shadow-lg p-8 slide-up-anim">
          <div className="mb-6 border-b pb-4 flex justify-between items-center">
             <h2 className="heading-2 m-0 text-primary">Edit Profile Information</h2>
             <button onClick={() => setIsEditMode(false)} className="btn btn-secondary p-2"><X size={20}/></button>
          </div>
          {message && <div className="alert alert-success mb-6">{message}</div>}
          {error && <div className="alert alert-danger mb-6">{error}</div>}

          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            <h3 className="heading-3 mb-0 text-primary border-b pb-2">Academic Information</h3>
            <div className="grid grid-2 gap-6 mt-2">
              <div className="input-group">
                  <label className="input-label">Full Name</label>
                  <input type="text" name="name" className="input-field" value={formData.name || ''} onChange={handleChange} required />
              </div>
              <div className="input-group">
                  <label className="input-label">Roll Number</label>
                  <input type="text" name="rollNo" className="input-field" value={formData.rollNo || ''} onChange={handleChange} required />
              </div>
              <div className="input-group">
                  <label className="input-label">Mobile Number</label>
                  <input type="text" name="mobileNo" className="input-field" pattern="\d{10}" title="Please enter exactly 10 digits" maxLength="10" placeholder="e.g. 9876543210" value={formData.mobileNo || ''} onChange={handleChange} required />
              </div>
              <div className="input-group">
                  <label className="input-label">Email</label>
                  <input type="email" className="input-field" value={user?.email || ''} disabled />
              </div>
              
              <div className="input-group">
                  <label className="input-label">Department Type</label>
                  <select name="departmentType" className="input-field" value={formData.departmentType || ''} onChange={handleChange} required>
                     <option value="" disabled>Select Department Type</option>
                     <option value="BSc">BSc</option>
                     <option value="BE">BE</option>
                  </select>
              </div>

              <div className="input-group">
                  <label className="input-label">Course</label>
                  <select name="course" className="input-field" value={formData.course || ''} onChange={handleChange} required disabled={!formData.departmentType}>
                     <option value="" disabled>Select Course</option>
                     {formData.departmentType === 'BE' && ['CSE', 'IT', 'EEE', 'ECE', 'MECH', 'CIVIL'].map(c => <option key={c} value={c}>{c}</option>)}
                     {formData.departmentType === 'BSc' && ['IS', 'CSD', 'SS'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
              </div>

              <div className="input-group">
                  <label className="input-label">Start Year</label>
                  <select name="startYear" className="input-field" value={formData.startYear || ''} onChange={handleChange} required>
                     <option value="" disabled>Select Year</option>
                     {Array.from({length: 31}, (_, i) => 2000 + i).map(year => (
                        <option key={year} value={year}>{year}</option>
                     ))}
                  </select>
              </div>

              <div className="input-group">
                  <label className="input-label">Batch Year (Auto-calculated)</label>
                  <input type="text" className="input-field bg-gray-100 cursor-not-allowed" value={formData.batchYear || ''} disabled />
              </div>
            </div>

            <div className="grid grid-2 gap-6">
                <div className="input-group">
                    <label className="input-label flex items-center gap-2"><Linkedin size={16}/> LinkedIn URL</label>
                    <input type="text" name="linkedIn" className="input-field" value={formData.linkedIn || ''} onChange={handleChange} />
                </div>
                <div className="input-group">
                    <label className="input-label flex items-center gap-2"><Github size={16}/> GitHub URL</label>
                    <input type="text" name="github" className="input-field" value={formData.github || ''} onChange={handleChange} />
                </div>
            </div>

            <div className="input-group">
                  <label className="input-label">Skills (comma separated)</label>
                  <input type="text" className="input-field" value={formData.skills?.join(', ') || ''} onChange={(e) => setFormData({...formData, skills: e.target.value.split(',').map(s=>s.trim())})} />
            </div>

            <div className="input-group">
                  <label className="input-label">About Me</label>
                  <textarea name="bio" className="input-field" rows="4" value={formData.bio || ''} onChange={handleChange}></textarea>
            </div>

            {/* Dynamic Work Experiences Section */}
            <div className="workplace-section flex flex-col gap-6 border-t pt-6">
                <div className="flex justify-between items-center bg-pink-50 p-4 rounded-xl border border-pink-100">
                    <div className="flex items-center gap-2 text-primary">
                        <Briefcase size={24} />
                        <h3 className="heading-3 m-0">Work Experience</h3>
                    </div>
                    <button type="button" onClick={addWorkExp} className="btn btn-primary flex items-center gap-2 text-sm px-4 py-2" style={{ background: 'linear-gradient(135deg, #ff2a85, #ff6eb4)', border: 'none', borderRadius: '8px' }}>
                        <Plus size={16} /> Add Company
                    </button>
                </div>

                {(formData.workExperiences || []).map((work, idx) => (
                    <div key={idx} className="card bg-white border border-gray-200 p-6 relative shadow-sm" style={{ borderRadius: '12px', borderLeft: work.current ? '5px solid #ff2a85' : '1px solid #eee' }}>
                        <button type="button" className="absolute top-4 right-4 text-gray-400 hover:text-red-500 bg-transparent border-none cursor-pointer p-2 transition-hover" onClick={() => removeWorkExp(idx)} title="Remove Company">
                            <Trash2 size={20} />
                        </button>
                        
                        <h4 className="font-bold text-gray-800 mb-5 pb-2 border-b">Company Entry #{idx + 1}</h4>
                        
                        <div className="grid grid-2 gap-4">
                            <div className="input-group">
                                <label className="input-label font-medium">Company Name</label>
                                <input type="text" className="input-field bg-gray-50" placeholder="e.g. Google, TCS" value={work.companyName || ''} onChange={e => handleWorkExpChange(idx, 'companyName', e.target.value)} required />
                            </div>
                            <div className="input-group">
                                <label className="input-label font-medium">Job Role / Title</label>
                                <input type="text" className="input-field bg-gray-50" placeholder="e.g. Software Engineer" value={work.role || ''} onChange={e => handleWorkExpChange(idx, 'role', e.target.value)} required />
                            </div>
                            <div className="input-group">
                                <label className="input-label font-medium">Location</label>
                                <input type="text" className="input-field bg-gray-50" placeholder="e.g. Chennai, Remote" value={work.location || ''} onChange={e => handleWorkExpChange(idx, 'location', e.target.value)} required />
                            </div>
                            <div className="input-group">
                                <label className="input-label font-medium">Joining Year</label>
                                <select className="input-field bg-gray-50" value={work.joiningYear || ''} onChange={e => handleWorkExpChange(idx, 'joiningYear', e.target.value)} required>
                                    <option value="" disabled>Select Year</option>
                                    {Array.from({length: 40}, (_, i) => new Date().getFullYear() - i).map(year => (
                                        <option key={year} value={year}>{year}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        
                        <div className="mt-5 flex items-center gap-3 p-3 bg-pink-50 rounded-lg w-max">
                            <input type="checkbox" id={`current_${idx}`} checked={work.current || false} onChange={e => handleWorkExpChange(idx, 'current', e.target.checked)} style={{width: '20px', height: '20px', accentColor: '#ff2a85', cursor: 'pointer'}} />
                            <label htmlFor={`current_${idx}`} className="font-semibold text-pink-800 cursor-pointer user-select-none">Currently Working Here</label>
                        </div>
                    </div>
                ))}
                
                {(!formData.workExperiences || formData.workExperiences.length === 0) && (
                    <div className="text-center p-8 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                        <Briefcase size={32} className="text-gray-400 mx-auto mb-3" />
                        <p className="text-gray-600 font-medium">No work experiences added yet.</p>
                        <p className="text-sm text-gray-500 mt-1">Click the "Add Company" button to showcase your career timeline.</p>
                    </div>
                )}
            </div>

            <div className="pt-6 border-t flex justify-end">
              <button type="submit" className="btn btn-primary btn-lg" disabled={saving} style={{ background: 'linear-gradient(135deg, #ff2a85, #ff6eb4)', border: 'none' }}>
                {saving ? 'Processing...' : 'Save Profile Changes'}
              </button>
            </div>
          </form>
        </div>
      ) : (
        // ================= VIEW MODE =================
        <div className="profile-view slide-up-anim">
          {/* Header Banner */}
          <div className="profile-banner glassmorphism-dark shadow-lg">
             <div className="banner-content flex flex-wrap gap-8 items-center">
                <div className="avatar-wrapper relative">
                    <div className="profile-avatar-large">
                        {formData.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <button className="avatar-edit-btn"><Camera size={16}/></button>
                </div>
                <div className="banner-info flex-1">
                    <div className="flex items-center gap-3 mb-1">
                        <h1 className="heading-1 text-white m-0">{formData.name || 'Alumni User'}</h1>
                        <span className="event-badge badge-gold"><CheckCircle size={14} className="inline-mr"/> Verified Alumni</span>
                    </div>
                    <h3 className="heading-3 font-normal text-gray-200 mb-2">
                        {currentWork.role || 'Alumni Professional'} {currentWork.companyName && `@ ${currentWork.companyName}`}
                    </h3>
                    <div className="flex gap-4 flex-wrap text-sm text-gray-300">
                        <span className="flex items-center gap-1"><FileText size={16}/> Roll: {formData.rollNo || 'N/A'}</span>
                        <span className="flex items-center gap-1"><MapPin size={16}/> {currentWork.location || 'Global'}</span>
                        <span className="flex items-center gap-1"><Award size={16}/> {formData.departmentType ? `${formData.departmentType} - ${formData.course}` : 'Not Set'}</span>
                        <span className="flex items-center gap-1"><Calendar size={16}/> Batch: {formData.batchYear || 'Not Set'}</span>
                        <span className="flex items-center gap-1">Mobile: {formData.mobileNo || 'N/A'}</span>
                    </div>
                </div>
                <div className="banner-socials flex gap-3">
                   {formData.linkedIn && <a href={formData.linkedIn} target="_blank" rel="noreferrer" className="social-btn"><Linkedin size={20}/></a>}
                   {formData.github && <a href={formData.github} target="_blank" rel="noreferrer" className="social-btn"><Github size={20}/></a>}
                </div>
             </div>
          </div>

          <div className="grid grid-4 gap-4 mb-8">
             <div className="mini-stat-card card transition-hover">
                <div className="icon-box bg-blue-100 text-blue-600"><Briefcase size={20}/></div>
                <div className="stat-details">
                    <h4 className="stat-val">{calculateExperience()}+ Years</h4>
                    <p className="stat-label">Total Experience</p>
                </div>
             </div>
             <div className="mini-stat-card card transition-hover">
                <div className="icon-box bg-green-100 text-green-600"><Award size={20}/></div>
                <div className="stat-details">
                    <h4 className="stat-val">{formData.skills?.length || 0}</h4>
                    <p className="stat-label">Endorsed Skills</p>
                </div>
             </div>
             <div className="mini-stat-card card transition-hover">
                <div className="icon-box bg-purple-100 text-purple-600"><Eye size={20}/></div>
                <div className="stat-details">
                    <h4 className="stat-val">342</h4>
                    <p className="stat-label">Profile Views</p>
                </div>
             </div>
             <div className="mini-stat-card card transition-hover">
                <div className="icon-box bg-gold-100 text-yellow-600"><TrendingUp size={20}/></div>
                <div className="stat-details">
                    <h4 className="stat-val">Top 10%</h4>
                    <p className="stat-label">Placement Rank</p>
                </div>
             </div>
          </div>

          <div className="profile-main-grid">
             {/* LEFT COLUMN */}
             <div className="flex flex-col gap-6">
                
                <div className="profile-card card shadow-sm">
                   <div className="card-header flex justify-between items-center mb-4">
                      <h3 className="heading-3 m-0 flex items-center gap-2"><FileText size={20} className="text-primary"/> About Me</h3>
                   </div>
                   <p className="text-gray-600 leading-relaxed">
                      {formData.bio || "No professional summary provided. Click 'Edit Profile' to add a detailed bio about your experience and career aspirations."}
                   </p>
                </div>

                <div className="profile-card card shadow-sm">
                   <h3 className="heading-3 mb-6 flex items-center gap-2 border-b pb-3"><Briefcase size={20} className="text-primary"/> Experience Timeline</h3>
                   
                   <div className="career-timeline">
                      {sortedExperiences.length > 0 ? sortedExperiences.map((work, idx) => (
                          <div key={idx} className="timeline-item">
                             <div className={`timeline-dot ${work.current ? 'bg-primary' : 'bg-gray-400'}`} style={work.current ? {boxShadow: '0 0 0 4px rgba(255, 42, 133, 0.2)'} : {}}></div>
                             <div className="timeline-content">
                                <h4 className="font-bold text-gray-800 flex items-center gap-2">
                                  {work.role} 
                                  {work.current && <span className="badge-sm bg-pink-100 text-pink-700 px-2 py-0.5 rounded text-xs">Current</span>}
                                </h4>
                                <h5 className={`font-medium ${work.current ? 'text-primary' : 'text-gray-600'} mb-1`}>{work.companyName}</h5>
                                <p className="text-xs text-gray-500 mb-2">{work.joiningYear} {work.current ? ' - Present' : ''} • {work.location}</p>
                                <div className={`company-logo flex items-center justify-center font-bold absolute -left-20 border-2 shadow-sm rounded-md w-12 h-12 ${work.current ? 'text-white bg-primary border-white' : 'text-gray-500 bg-gray-50 border-gray-200'}`}>
                                   {work.companyName.charAt(0).toUpperCase()}
                                </div>
                             </div>
                          </div>
                      )) : (
                         <p className="text-sm text-gray-500 italic pb-6">No experience recorded yet.</p>
                      )}

                      {formData.batchYear && (
                          <div className="timeline-item pt-4">
                             <div className="timeline-dot bg-gold"></div>
                             <div className="timeline-content">
                                <h4 className="font-bold text-gray-800">Graduated</h4>
                                <h5 className="font-medium text-gray-600 mb-1">Kongu Engineering College</h5>
                                <p className="text-xs text-gray-500 mb-2">Class of {formData.batchYear} • {formData.course ? `${formData.departmentType} (${formData.course})` : formData.departmentType}</p>
                                <div className="company-logo flex items-center justify-center text-gold bg-gold-100 rounded-md w-12 h-12 absolute -left-20 shadow-sm border border-gold-200">
                                   <Award size={24}/>
                                </div>
                             </div>
                          </div>
                      )}
                   </div>
                </div>
             </div>

             {/* RIGHT COLUMN */}
             <div className="flex flex-col gap-6">
                
                <div className="profile-card card shadow-sm">
                   <h3 className="heading-3 mb-4 flex items-center gap-2"><CheckCircle size={20} className="text-secondary"/> Core Skills</h3>
                   <div className="skills-chip-container">
                      {formData.skills && formData.skills.length > 0 ? (
                         formData.skills.map((skill, idx) => (
                            <span key={idx} className="skill-chip">{skill}</span>
                         ))
                      ) : (
                         <p className="text-gray-500 text-sm">No skills added yet.</p>
                      )}
                   </div>
                </div>

                <div className="profile-card card shadow-sm flex-col">
                   <h3 className="heading-3 mb-4 flex items-center gap-2"><BarChart2 size={20} className="text-purple-600"/> Personal Analytics</h3>
                   <p className="text-xs text-gray-500 mb-4">Estimated Career Growth Benchmark</p>
                   <div className="h-48 w-full">
                       <ResponsiveContainer width="100%" height="100%">
                         <LineChart data={salaryGrowth} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6"/>
                           <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fontSize: 10}}/>
                           <YAxis tickFormatter={(val)=>`$${val}k`} axisLine={false} tickLine={false} tick={{fontSize: 10}}/>
                           <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}/>
                           <Line type="monotone" dataKey="salary" stroke="#ff2a85" strokeWidth={3} dot={{r: 3, fill: '#ff2a85'}} activeDot={{r: 6}}/>
                         </LineChart>
                       </ResponsiveContainer>
                   </div>
                </div>
                <div className="profile-card card shadow-sm">
                   <h3 className="heading-3 mb-4 flex items-center gap-2"><FileText size={20} className="text-secondary"/> Professional Resume</h3>
                   
                   <div className="resume-box bg-gray-50 border border-gray-200 p-4 rounded-xl flex items-center justify-between transition-hover hover:border-primary mb-4">
                       <div className="flex items-center gap-3">
                          <div className={`${formData.resumeUrl ? 'bg-red-100 text-red-600' : 'bg-gray-200 text-gray-600'} p-2 rounded-lg`}>
                            <FileText size={24}/>
                          </div>
                          <div>
                             <h4 className="font-semibold text-gray-800 text-sm">
                               {formData.resumeUrl ? `${(formData.name || 'My').split(' ')[0]}_Resume` : 'No Resume Uploaded'}
                             </h4>
                             <p className="text-xs text-gray-500">
                               {formData.resumeUrl ? 'Verified Document' : 'Upload your professional resume (Max 5MB)'}
                             </p>
                          </div>
                       </div>
                       
                       {formData.resumeUrl ? (
                          <div className="flex gap-2">
                            <a 
                              href={`http://localhost:5000${formData.resumeUrl}`} 
                              target="_blank" 
                              rel="noreferrer" 
                              className="text-primary hover:text-secondary p-2 bg-pink-50 rounded-full"
                              title="View Resume"
                            >
                              <Download size={20}/>
                            </a>
                            <div className="relative">
                              <input 
                                type="file" 
                                accept=".pdf,.doc,.docx" 
                                className="absolute inset-0 opacity-0 cursor-pointer" 
                                onChange={handleResumeUpload} 
                              />
                              <button 
                                type="button" 
                                className="text-blue-500 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 p-2 rounded-full border-none cursor-pointer transition-hover"
                                title="Update Resume"
                              >
                                <Edit3 size={20}/>
                              </button>
                            </div>
                          </div>
                       ) : (
                          <div>
                            <input 
                              type="file" 
                              accept=".pdf,.doc,.docx" 
                              onChange={handleResumeUpload} 
                            />
                          </div>
                       )}
                   </div>
                </div>

                <div className="profile-card card shadow-sm">
                   <h3 className="heading-3 mb-4 flex items-center gap-2"><LinkIcon size={20} className="text-primary"/> External Links</h3>
                   <div className="flex flex-col gap-3">
                      {formData.linkedIn && <a href={formData.linkedIn} className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600"><Linkedin size={16}/> LinkedIn Profile <ChevronRight size={14} className="ml-auto"/></a>}
                      {formData.github && <a href={formData.github} className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"><Github size={16}/> GitHub Profile <ChevronRight size={14} className="ml-auto"/></a>}
                      {!formData.linkedIn && !formData.github && <span className="text-sm text-gray-400">No external links provided.</span>}
                   </div>
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default Profile;
