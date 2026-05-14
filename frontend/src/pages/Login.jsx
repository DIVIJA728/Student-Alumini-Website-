import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

const Login = () => {
  const [view, setView] = useState('login'); // login, forgot, reset
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // Simulated Login with Local Storage Array
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('mockUsers') || '[]');
      const user = users.find(u => u.email === email && u.password === password);
      
      if (user) {
        localStorage.setItem('token', 'mock-token-' + email);
        localStorage.setItem('user', JSON.stringify(user));
        navigate('/profile');
        window.location.reload();
      } else {
        setError('Invalid credentials or account not found');
      }
      setLoading(false);
    }, 1000);
  };

  const handleForgot = () => {
    if (!email) {
      setError('Please enter your email first to reset password');
      return;
    }
    setLoading(true);
    setError('');
    setMessage(`Simulating OTP send... Reset link sent to ${email}`);
    
    // Simulate email sent and auto-verify
    setTimeout(() => {
      setMessage('OTP Verified Automatically! Please enter new password.');
      setView('reset');
      setLoading(false);
    }, 2000);
  };

  const handleReset = (e) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setMessage('Password updated successfully!');
    setError('');
    setTimeout(() => {
      setView('login');
      setMessage('');
      setPassword('');
      setNewPassword('');
      setConfirmPassword('');
    }, 1500);
  };

  return (
    <div className="auth-container" style={{ background: 'linear-gradient(135deg, #fce4ec, #fff0f5)' }}>
      <div className="card auth-card" style={{ boxShadow: '0 15px 35px rgba(255, 42, 133, 0.1)', borderRadius: '16px', overflow: 'hidden' }}>
        
        {view === 'login' && (
          <div className="slide-up-anim">
            <h1 className="heading-1 text-center" style={{ color: '#ff2a85', marginBottom: '10px' }}>Welcome Back</h1>
            <p className="text-center text-muted mb-4">Sign in to your Student Alumni Profile</p>
            
            {error && <div className="alert alert-danger" style={{ backgroundColor: '#fdecea', color: '#f44336', border: 'none' }}>{error}</div>}
            
            <form onSubmit={handleLogin}>
              <div className="input-group mb-4">
                <label className="input-label" htmlFor="email" style={{ fontWeight: 600 }}>Email Address</label>
                <input type="email" id="email" className="input-field" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ borderColor: '#ddd', borderRadius: '10px', padding: '12px' }} />
              </div>
              <div className="input-group mb-4">
                <label className="input-label" htmlFor="password" style={{ fontWeight: 600 }}>Password</label>
                <input type="password" id="password" className="input-field" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ borderColor: '#ddd', borderRadius: '10px', padding: '12px' }} />
              </div>
              <button type="submit" className="btn btn-primary btn-block" disabled={loading} style={{ background: 'linear-gradient(135deg, #ff2a85, #ff6eb4)', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: 'bold' }}>
                {loading ? 'Signing In...' : 'Sign In'}
              </button>
            </form>
            
            <div className="text-center mt-4 mb-2">
              <button onClick={() => { setError(''); setMessage(''); setView('forgot'); }} className="auth-link text-sm" style={{ background: 'none', border: 'none', color: '#ff6eb4', cursor: 'pointer', fontWeight: 600, padding: 0 }}>Forgot password?</button>
            </div>
            <div className="auth-footer text-center mt-2 border-t pt-3">
              <p style={{ fontSize: '14px' }}>Don't have an account? <Link to="/register" className="auth-link" style={{color: '#ff2a85', fontWeight: 600}}>Register here</Link></p>
            </div>
          </div>
        )}

        {view === 'forgot' && (
          <div className="slide-up-anim">
            <h1 className="heading-1 text-center" style={{ color: '#ff2a85', marginBottom: '10px' }}>Reset Password</h1>
            <p className="text-center text-muted mb-4" style={{ fontSize: '14px', padding: '0 10px' }}>Enter your email to receive a reset link/OTP.</p>
            
            {error && <div className="alert alert-danger" style={{ backgroundColor: '#fdecea', color: '#f44336' }}>{error}</div>}
            {message && <div className="alert alert-success" style={{ backgroundColor: '#eafaf1', color: '#4CAF50' }}>{message}</div>}
            
            <div className="input-group mb-4">
              <label className="input-label" style={{ fontWeight: 600 }}>Email Address</label>
              <input type="email" className="input-field" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ borderColor: '#ddd', borderRadius: '10px', padding: '12px' }} />
            </div>
            <button onClick={handleForgot} className="btn btn-primary btn-block mt-2" disabled={loading} style={{ background: 'linear-gradient(135deg, #ff2a85, #ff6eb4)', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: 'bold' }}>
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
            <div className="text-center mt-4">
              <button onClick={() => { setError(''); setMessage(''); setView('login'); }} className="auth-link text-sm" style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', fontWeight: 500 }}>Back to Sign In</button>
            </div>
          </div>
        )}

        {view === 'reset' && (
          <div className="slide-up-anim">
            <h1 className="heading-1 text-center" style={{ color: '#ff2a85', marginBottom: '10px' }}>New Password</h1>
            <p className="text-center" style={{ color: '#4CAF50', fontSize: '14px', fontWeight: 500, marginBottom: '20px' }}>{message}</p>
            
            {error && <div className="alert alert-danger" style={{ backgroundColor: '#fdecea', color: '#f44336' }}>{error}</div>}
            
            <form onSubmit={handleReset}>
              <div className="input-group mb-4">
                <label className="input-label" style={{ fontWeight: 600 }}>New Password</label>
                <input type="password" className="input-field" placeholder="Min. 6 chars" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required style={{ borderColor: '#ddd', borderRadius: '10px', padding: '12px' }} />
              </div>
              <div className="input-group mb-4">
                <label className="input-label" style={{ fontWeight: 600 }}>Confirm Password</label>
                <input type="password" className="input-field" placeholder="Re-enter password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required style={{ borderColor: '#ddd', borderRadius: '10px', padding: '12px' }} />
              </div>
              <button type="submit" className="btn btn-primary btn-block mt-2" style={{ background: 'linear-gradient(135deg, #ff2a85, #ff6eb4)', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: 'bold' }}>
                Update Password
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};

export default Login;
