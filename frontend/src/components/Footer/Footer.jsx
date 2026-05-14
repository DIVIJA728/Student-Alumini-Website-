import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react'; // Added import for GraduationCap
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap className="text-primary" size={24} />
            <h3 className="heading-3 m-0 text-white">KEC AlumniHub</h3>
          </div>
          <p className="text-muted text-sm" style={{maxWidth: '300px'}}>
            Connecting generations of excellence. KEC AlumniHub is the premier platform for alumni, students, and staff to network, grow, and succeed together.
          </p>
        </div>
        
        <div className="footer-links">
          <h3 className="footer-title">Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/events">Events</Link></li>
            <li><Link to="/reports">Reports</Link></li>
          </ul>
        </div>
        
        <div className="footer-links">
          <h3 className="footer-title">Support</h3>
          <ul>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/login">Sign In</Link></li>
            <li><Link to="/register">Register</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom text-center text-muted text-sm pt-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
        <p>&copy; {new Date().getFullYear()} KEC AlumniHub. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
