import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Globe, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3447.018197170155!2d77.60447361113054!3d11.274191088856272!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba96d47970897b!2sKongu%20Engineering%20College!5e1!3m2!1sen!2sin!4v1703052000000!5m2!1sen!2sin";

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Message sent successfully! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact-container container py-12">
      <div className="text-center mb-12">
        <div className="section-badge mb-4">Connect</div>
        <h1 className="heading-1">Contact KEC Alumni Association</h1>
        <p className="text-secondary text-lg" style={{ maxWidth: '650px', margin: '0 auto' }}>
          Have questions about the alumni network, memberships, or upcoming events? Our team is here to help you stay connected with your alma mater.
        </p>
      </div>

      <div className="grid grid-2 gap-12">
        {/* Contact Info & Map */}
        <div className="contact-info-stack flex flex-col gap-8">
          <div className="card border-0 shadow-md p-0 overflow-hidden" style={{height: '350px'}}>
             <iframe 
                src={mapUrl}
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="KEC Location"
             ></iframe>
          </div>

          <div className="grid grid-2 gap-6">
            <div className="info-card card bg-white">
               <div className="flex items-center gap-4 mb-4">
                  <div className="icon-box-sm bg-primary text-white">
                      <MapPin size={22} />
                  </div>
                  <h3 className="heading-3 m-0">Location</h3>
               </div>
               <p className="text-secondary text-sm leading-relaxed">
                  Kongu Engineering College,<br />
                  Perundurai, Erode - 638060,<br />
                  Tamil Nadu, India.
               </p>
            </div>
            <div className="info-card card bg-white">
               <div className="flex items-center gap-4 mb-4">
                  <div className="icon-box-sm bg-secondary text-white">
                      <Mail size={22} />
                  </div>
                  <h3 className="heading-3 m-0">Email Hub</h3>
               </div>
               <p className="text-secondary text-sm">
                  <a href="mailto:alumni@kongu.edu" className="block text-primary font-semibold hover:underline">alumni@kongu.edu</a>
                  <a href="mailto:support@kec-alumnihub.com" className="block mt-1 hover:underline">support@kec-alumnihub.com</a>
               </p>
            </div>
          </div>
          
          <div className="flex justify-center gap-6 py-4">
              <a href="#" className="social-icon bg-white shadow-sm p-3 rounded-full text-secondary hover:text-primary hover:shadow-md transition-all"><Facebook size={24}/></a>
              <a href="#" className="social-icon bg-white shadow-sm p-3 rounded-full text-secondary hover:text-primary hover:shadow-md transition-all"><Twitter size={24}/></a>
              <a href="#" className="social-icon bg-white shadow-sm p-3 rounded-full text-secondary hover:text-primary hover:shadow-md transition-all"><Linkedin size={24}/></a>
              <a href="#" className="social-icon bg-white shadow-sm p-3 rounded-full text-secondary hover:text-primary hover:shadow-md transition-all"><Instagram size={24}/></a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-wrapper">
          <div className="card shadow-lg p-10 border-0">
            <h2 className="heading-2 mb-6">Send us a Message</h2>
            {status && <div className="alert alert-success mb-6">{status}</div>}
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="input-group m-0">
                <label className="input-label" htmlFor="name">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="input-field" 
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required 
                />
              </div>
              <div className="input-group m-0">
                <label className="input-label" htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  className="input-field" 
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required 
                />
              </div>
              <div className="input-group m-0">
                <label className="input-label" htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  className="input-field" 
                  rows="6" 
                  placeholder="How can we help you today?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-lg mt-2 flex items-center justify-center gap-3">
                Send Message <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
