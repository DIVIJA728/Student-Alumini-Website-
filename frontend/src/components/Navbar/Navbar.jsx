import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, User as UserIcon, GraduationCap } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));

  const logoutHandler = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container nav-container flex items-center justify-between">
      <div className="navbar-brand">
        <Link to="/" className="flex items-center gap-2">
          <GraduationCap className="text-primary" size={28} />
          <span className="brand-text">KEC AlumniHub</span>
        </Link>
      </div>  <ul className="nav-links flex items-center gap-4">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/events">Events</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/reports">Reports</Link></li>
          
          {token ? (
            <>
              {user?.role === 'staff' && (
                <li><Link to="/staff">Dashboard</Link></li>
              )}
              {user?.role !== 'staff' && (
                <li><Link to="/profile">My Profile</Link></li>
              )}
              <li>
                <button onClick={logoutHandler} className="btn nav-btn-logout">
                  <LogOut size={18} style={{ marginRight: '0.5rem' }} /> Logout
                </button>
              </li>
            </>
          ) : (
            <li>
              <Link to="/login" className="btn btn-primary">Sign In</Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
