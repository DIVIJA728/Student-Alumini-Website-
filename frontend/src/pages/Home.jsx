import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Calendar, Briefcase, GraduationCap, MapPin, ArrowRight } from 'lucide-react';
import './Home.css';

const Home = () => {
  const demoEvents = [
    { id: 1, title: 'Alumni Meet 2025', date: 'March 15, 2025', location: 'KEC Main Auditorium', image: '/kec-campus.png', desc: 'Annual grand gathering of KEC alumni across all batches.' },
    { id: 5, title: 'KEC Alumni Networking Meetup', date: 'April 05, 2025', location: 'KEC Innovation Hub', image: '/event-networking.png', desc: 'Connect with fellow alumni to grow your professional network.' },
    { id: 6, title: 'Innovation & Startup Talk', date: 'April 12, 2025', location: 'Seminar Hall 1', image: '/event-startup.png', desc: 'Learn about the startup ecosystem from successful KEC entrepreneurs.' },
    { id: 2, title: 'Career Guidance Seminar', date: 'April 20, 2025', location: 'Virtual (Zoom)', image: '/kec-about-1.png', desc: 'Expert advice on navigating the modern tech industry.' },
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section flex items-center justify-center text-center">
        <div className="container hero-content">
          <h1 className="hero-title">Kongu Engineering College AlumniHub</h1>
          <h2 className="hero-subtitle-sub mt-2">(KEC AlumniHub)</h2>
          <p className="hero-description mb-8">Connecting generations of excellence. Join the premier platform for KEC alumni, students, and staff.</p>
          <div className="hero-actions flex justify-center gap-4">
            <Link to="/register" className="btn btn-primary btn-lg">Join the Network</Link>
            <Link to="/login" className="btn btn-outline-lg">Sign In</Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section container py-12">
        <div className="grid grid-2 gap-12 items-center">
          <div className="about-text-content">
            <div className="section-badge mb-4">About KEC</div>
            <h2 className="heading-1 mb-6">Kongu Engineering College</h2>
            <p className="text-secondary mb-6 text-lg leading-relaxed">
              Established in 1984, Kongu Engineering College (KEC) has consistently been ranked among the top technical institutions in India. Affiliated with Anna University, the institution is a pioneer in technical education and innovation.
            </p>
            <p className="text-secondary mb-8 text-lg leading-relaxed">
              Spread across a lush 167-acre campus in Perundurai, Erode, KEC provides a transformative environment with state-of-the-art laboratories and a culture that fosters leadership. Our alumni are global trailblazers in technology, research, and entrepreneurship.
            </p>
            <div className="grid grid-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="icon-box-sm bg-primary-light text-primary">
                  <GraduationCap size={20} />
                </div>
                <span className="font-semibold">Top Academic Excellence</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="icon-box-sm bg-secondary-light text-secondary">
                  <Briefcase size={20} />
                </div>
                <span className="font-semibold">Industry-Ready Training</span>
              </div>
            </div>
            <Link to="/contact" className="btn btn-secondary mt-10 flex items-center gap-2">
              Learn More <ArrowRight size={18} />
            </Link>
          </div>
          <div className="about-images-grid grid grid-2 gap-4">
            <div className="about-img-large">
              <img src="/kec-campus.png" alt="KEC Campus" className="rounded-lg shadow-lg" style={{width: '100%', height: '400px', objectFit: 'cover'}} />
            </div>
            <div className="about-img-stack flex flex-col gap-4">
                <img src="/kec-about-1.png" alt="KEC Life" className="rounded-lg shadow-md" style={{width: '100%', height: '190px', objectFit: 'cover'}} />
                <img src="/kec-about-2.png" alt="KEC Lab" className="rounded-lg shadow-md" style={{width: '100%', height: '190px', objectFit: 'cover'}} />
            </div>
          </div>
        </div>
      </section>

      {/* Events Preview Section */}
      <section className="events-section bg-gray-50 py-16">
        <div className="container">
          <div className="flex justify-between items-end mb-10">
            <div className="section-header">
              <div className="section-badge mb-4">Engagement</div>
              <h2 className="heading-1 m-0">Upcoming Events</h2>
              <p className="text-muted mt-2">Join our upcoming campus and virtual events to stay connected.</p>
            </div>
            <Link to="/events" className="btn btn-outline flex items-center gap-2">
              View All Events <ArrowRight size={18} />
            </Link>
          </div>
          
          <div className="grid grid-2 gap-8">
            {demoEvents.map((evt) => (
              <div key={evt.id} className="card event-banner-card overflow-hidden p-0 flex">
                <div className="event-img-wrapper" style={{width: '40%', height: 'auto'}}>
                   <img src={evt.image} alt={evt.title} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                </div>
                <div className="event-info p-6 flex flex-col justify-between" style={{width: '60%'}}>
                  <div>
                    <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mb-2">
                      <Calendar size={14} /> {evt.date}
                    </div>
                    <h3 className="heading-3 mb-2">{evt.title}</h3>
                    <p className="text-muted text-sm line-clamp-2">{evt.desc}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted mt-4">
                    <MapPin size={14} /> {evt.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Statistics */}
      <section className="stats-section py-20 bg-primary text-white text-center">
        <div className="container">
            <div className="grid grid-3 gap-12">
                <div className="stat-item">
                    <div className="stat-number heading-1 m-0 text-white" style={{fontSize: '3.5rem'}}>50,000+</div>
                    <p className="stat-label text-accent font-bold uppercase tracking-widest mt-2">Active Alumni</p>
                    <p className="text-sm opacity-80 mt-2">Spanning 30+ countries worldwide</p>
                </div>
                <div className="stat-item">
                    <div className="stat-number heading-1 m-0 text-white" style={{fontSize: '3.5rem'}}>1,200+</div>
                    <p className="stat-label text-accent font-bold uppercase tracking-widest mt-2">Partner Companies</p>
                    <p className="text-sm opacity-80 mt-2">Leading global corporations hire from KEC</p>
                </div>
                <div className="stat-item">
                    <div className="stat-number heading-1 m-0 text-white" style={{fontSize: '3.5rem'}}>100+</div>
                    <p className="stat-label text-accent font-bold uppercase tracking-widest mt-2">Annual Events</p>
                    <p className="text-sm opacity-80 mt-2">Networking, tech talks, and reunions</p>
                </div>
            </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-20 text-center container">
          <div className="card bg-accent-light border-0 p-12 overflow-hidden relative" style={{borderRadius: 'var(--radius-lg)'}}>
              <div className="relative z-10">
                <h2 className="heading-1 mb-4">Ready to Reconnect?</h2>
                <p className="text-secondary mb-8 text-lg" style={{maxWidth: '600px', margin: '0 auto'}}>
                    Join thousands of other KECians today. Share your progress, find mentors, and give back to your alma mater.
                </p>
                <Link to="/register" className="btn btn-primary btn-lg">Create Your Account</Link>
              </div>
          </div>
      </section>
    </div>
  );
};

export default Home;
