import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'alumni'
  });
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }
    
    // Bypass Backend and use Local Storage directly for Data Handling requirement
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('mockUsers') || '[]');
      if (users.find(u => u.email === formData.email)) {
        setError('Email already registered');
        setLoading(false);
        return;
      }
      
      const newUser = {
        name: formData.name, email: formData.email, 
        password: formData.password, role: formData.role
      };
      
      users.push(newUser);
      localStorage.setItem('mockUsers', JSON.stringify(users));
      
      // Initialize completely empty profile tied to account
      const profiles = JSON.parse(localStorage.getItem('mockProfiles') || '{}');
      profiles[formData.email] = {
         name: formData.name, email: formData.email, role: formData.role,
         rollNo: '', mobileNo: '', department: '', startYear: '', batchYear: '', bio: '', linkedIn: '', github: '', skills: [],
         workExperiences: []
      };
      localStorage.setItem('mockProfiles', JSON.stringify(profiles));

      localStorage.setItem('token', 'mock-token-' + formData.email);
      localStorage.setItem('user', JSON.stringify(newUser));
      navigate('/');
      window.location.reload(); 
    }, 500);
  };

  return (
    <div className="auth-container">
      <div className="card auth-card">
        <h1 className="heading-1 text-center">Join AlumniHub</h1>
        <p className="text-center text-muted mb-4">Create your account to connect with the community</p>
        
        {error && <div className="auth-error" style={{color: '#f44336', backgroundColor: '#fdecea', padding: '10px', borderRadius: '8px', marginBottom: '15px'}}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label" htmlFor="name">Full Name</label>
            <input type="text" id="name" name="name" className="input-field" placeholder="John Doe" value={formData.name} onChange={handleChange} required />
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="email">Email Address</label>
            <input type="email" id="email" name="email" className="input-field" placeholder="you@example.com" value={formData.email} onChange={handleChange} required />
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="role">I am a</label>
            <select id="role" name="role" className="input-field" value={formData.role} onChange={handleChange}>
              <option value="alumni">Alumni</option>
              <option value="student">Current Student</option>
              <option value="staff">Staff/Faculty</option>
            </select>
          </div>
          
          <div className="input-group">
            <label className="input-label" htmlFor="password">Password</label>
            <input type="password" id="password" name="password" className="input-field" placeholder="••••••••" value={formData.password} onChange={handleChange} required />
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="confirmPassword">Confirm Password</label>
            <input type="password" id="confirmPassword" name="confirmPassword" className="input-field" placeholder="••••••••" value={formData.confirmPassword} onChange={handleChange} required />
          </div>
          
          <button type="submit" className="btn btn-primary btn-block" disabled={loading} style={{ background: 'linear-gradient(135deg, #ff2a85, #ff6eb4)', border: 'none' }}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>
        
        <div className="auth-footer text-center mt-4">
          <p>Already have an account? <Link to="/login" className="auth-link" style={{color: '#ff2a85', fontWeight: 600}}>Sign in</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;
