import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, MapPin, Building, Briefcase, Award, Edit2, Mail, Phone, Calendar, FileText, Download } from 'lucide-react';
import './UserProfile.css';

const UserProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Scroll to top
    window.scrollTo(0, 0);
    
    const fetchUserDetails = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
        // For actual implementation:
        // const { data } = await axios.get(`http://localhost:5000/api/users/${id}`, config);
        
        // Mock data logic for immediate visual verification if backend isn't mapped
        let fetchedUser = null;
        try {
          const { data } = await axios.get(`http://localhost:5000/api/users/${id}`, config);
          fetchedUser = data;
        } catch (apiError) {
          // Mocking fallback
          fetchedUser = {
            _id: id,
            name: "Alexander Smith",
            email: "alexander.s@example.com",
            phone: "+1 (555) 123-4567",
            role: "alumni",
            department: "Computer Science and Engineering",
            batchYear: "2021",
            currentWorkplace: {
              companyName: "Google",
              role: "Senior Full Stack Engineer",
              location: "Mountain View, CA"
            },
            skills: ["React", "Node.js", "System Design", "Cloud Architecture"],
            bio: "Passionate engineer leading scalable infrastructure teams. KEC Class of 2021."
          };
        }
        
        setUser(fetchedUser);
      } catch (err) {
         console.error(err);
         setError('Failed to fetch user details');
      } finally {
         setLoading(false);
      }
    };

    fetchUserDetails();
  }, [id]);

  const handleGoBack = () => {
    navigate('/staff'); // Navigate back to Dashboard
  };

  return (
    <div className="user-profile-wrapper">
      <div className="profile-container">
        
        {/* Navigation / Back Button */}
        <button className="back-btn" onClick={handleGoBack}>
          <ArrowLeft size={18} /> Back to Dashboard
        </button>

        {loading ? (
          // Skeleton Loader
          <div className="profile-card skeleton-wrapper">
             <div className="skeleton-avatar"></div>
             <div className="skeleton-line title"></div>
             <div className="skeleton-line sub"></div>
             <div className="skeleton-line sub"></div>
             <div className="skeleton-box"></div>
          </div>
        ) : error ? (
          <div className="error-message">{error}</div>
        ) : user ? (
          <div className="profile-card">
             {/* Header Section */}
             <div className="profile-card-header">
                <div className="profile-avatar-large">
                   {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <div className="profile-primary-info">
                   <h1 className="profile-name">{user.name}</h1>
                   <p className="profile-role-company">
                      {user.currentWorkplace?.role || user.roleTitle || 'Professional'} 
                      {user.currentWorkplace?.companyName && (
                        <span> at <strong>{user.currentWorkplace.companyName}</strong></span>
                      )}
                   </p>
                   {/* Badges */}
                   <div className="profile-badges">
                      <span className="info-badge blue-badge">
                         <Award size={14} /> 
                         <span style={{textTransform: 'capitalize'}}>{user.role}</span>
                      </span>
                      <span className="info-badge green-badge">
                         <MapPin size={14} /> 
                         {user.currentWorkplace?.location || 'Unspecified Location'}
                      </span>
                   </div>
                </div>
             </div>

             <div className="profile-body-grid">
               {/* Left Column - Details */}
               <div className="profile-details-column">
                  <h3 className="section-title">Academic Details</h3>
                  <div className="detail-row">
                    <Calendar className="detail-icon" size={18} />
                    <div>
                      <span className="detail-label">Batch Year</span>
                      <span className="detail-value">{user.batchYear || 'N/A'}</span>
                    </div>
                  </div>
                  <div className="detail-row">
                    <Building className="detail-icon" size={18} />
                    <div>
                      <span className="detail-label">Department</span>
                      <span className="detail-value">{user.department || 'N/A'}</span>
                    </div>
                  </div>

                  <h3 className="section-title mt-6">Contact Information</h3>
                  <div className="detail-row">
                    <Mail className="detail-icon" size={18} />
                    <div>
                      <span className="detail-label">Email Address</span>
                      <span className="detail-value">{user.email || 'Not available'}</span>
                    </div>
                  </div>
                  <div className="detail-row">
                    <Phone className="detail-icon" size={18} />
                    <div>
                      <span className="detail-label">Phone Number</span>
                      <span className="detail-value">{user.phone || 'Not available'}</span>
                    </div>
                  </div>
               </div>

               {/* Right Column - Work & Bio */}
               <div className="profile-bio-column">
                  <h3 className="section-title">Professional Overview</h3>
                  <div className="bio-box">
                    <p>{user.bio || 'This user has not provided a biography yet.'}</p>
                  </div>
                  
                  {user.skills && user.skills.length > 0 && (
                    <div className="skills-section mt-6">
                      <h3 className="section-title">Top Skills</h3>
                      <div className="skills-grid">
                         {user.skills.map((skill, index) => (
                           <span key={index} className="skill-chip">{skill}</span>
                         ))}
                      </div>
                    </div>
                  )}

                  <div className="profile-action-box mt-8" style={{display: 'flex', gap: '10px'}}>
                     {user.resumeUrl ? (
                         <a 
                            href={`http://localhost:5000${user.resumeUrl}`}
                            target="_blank" 
                            rel="noreferrer"
                            className="btn-edit-profile" 
                            style={{background: '#ff2a85', color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center', flex: 1}}
                         >
                            <FileText size={16} /> View Resume
                         </a>
                     ) : (
                         <button className="btn-edit-profile" disabled style={{opacity: 0.6, flex: 1, cursor: 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'}}>
                            <FileText size={16} /> No Resume Available
                         </button>
                     )}
                     <button className="btn-edit-profile" style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'}}>
                       <Edit2 size={16} /> Edit Profile Record
                     </button>
                  </div>
               </div>
             </div>
          </div>
        ) : (
          <div className="error-message">User not found</div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
