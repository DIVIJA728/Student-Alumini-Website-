import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, MapPin, Clock, Edit2 } from 'lucide-react';
import './Events.css';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [currentEventId, setCurrentEventId] = useState(null);
  
  const [formData, setFormData] = useState({ 
    title: '', 
    date: '', 
    location: '', 
    description: '',
    imageUrl: '' 
  });
  
  const [creating, setCreating] = useState(false);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/events');
      setEvents(data);
    } catch (err) {
      setError('Failed to fetch events');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOrUpdate = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      
      if (isEdit) {
        await axios.put(`http://localhost:5000/api/events/${currentEventId}`, formData, config);
        alert('Event updated successfully!');
      } else {
        await axios.post('http://localhost:5000/api/events', formData, config);
        alert('Event created successfully! Notifications sent.');
      }
      
      handleCloseModal();
      fetchEvents();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save event');
    } finally {
      setCreating(false);
    }
  };

  const handleRSVP = async (eventId) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return alert('Please login to RSVP');

      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post(`http://localhost:5000/api/events/${eventId}/rsvp`, {}, config);
      alert('RSVP successful!');
      fetchEvents();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to RSVP');
    }
  };

  const openCreateModal = () => {
    setIsEdit(false);
    setFormData({ title: '', date: '', location: '', description: '', imageUrl: '' });
    setShowModal(true);
  };

  const openEditModal = (event) => {
    setIsEdit(true);
    setCurrentEventId(event._id);
    // Format date for datetime-local input
    const dateStr = event.date ? new Date(event.date).toISOString().slice(0, 16) : '';
    setFormData({
      title: event.title,
      date: dateStr,
      location: event.location,
      description: event.description,
      imageUrl: event.imageUrl || ''
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEdit(false);
    setCurrentEventId(null);
  };

  if (loading) return <div className="container mt-4">Loading events...</div>;

  return (
    <div className="container events-container">
      <div className="flex justify-between items-center mb-8">
        <div className="section-header">
           <h1 className="heading-1 m-0">KEC Events</h1>
           <p className="text-secondary">Community activities and networking opportunities</p>
        </div>
        {user?.role === 'staff' && (
           <button className="btn btn-primary btn-lg" onClick={openCreateModal}>+ Create Event</button>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content card shadow-lg m-4" style={{maxWidth: '600px'}}>
             <h2 className="heading-2 mb-6">{isEdit ? 'Update Event' : 'Create New Event'}</h2>
             <form onSubmit={handleCreateOrUpdate} className="flex flex-col gap-5">
                <div className="input-group">
                  <label className="input-label">Event Title</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    required 
                    value={formData.title} 
                    onChange={e => setFormData({...formData, title: e.target.value})} 
                  />
                </div>
                <div className="grid grid-2 gap-4">
                    <div className="input-group">
                        <label className="input-label">Date & Time</label>
                        <input 
                            type="datetime-local" 
                            className="input-field" 
                            required 
                            value={formData.date} 
                            onChange={e => setFormData({...formData, date: e.target.value})} 
                        />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Location</label>
                        <input 
                            type="text" 
                            className="input-field" 
                            placeholder="Campus or link" 
                            required 
                            value={formData.location} 
                            onChange={e => setFormData({...formData, location: e.target.value})} 
                        />
                    </div>
                </div>
                <div className="input-group">
                  <label className="input-label">Image URL (Optional)</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    placeholder="https://..." 
                    value={formData.imageUrl} 
                    onChange={e => setFormData({...formData, imageUrl: e.target.value})} 
                  />
                </div>
                <div className="input-group">
                  <label className="input-label">Description</label>
                  <textarea 
                    className="input-field" 
                    rows="4" 
                    required 
                    value={formData.description} 
                    onChange={e => setFormData({...formData, description: e.target.value})}
                  ></textarea>
                </div>
                <div className="flex justify-end gap-3 mt-4">
                  <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>Cancel</button>
                  <button type="submit" className="btn btn-primary" disabled={creating}>
                    {creating ? (isEdit ? 'Updating...' : 'Creating...') : (isEdit ? 'Update Event' : 'Create Event')}
                  </button>
                </div>
             </form>
          </div>
        </div>
      )}

      {error && <div className="alert alert-danger mb-4">{error}</div>}

      <div className="grid grid-3 gap-8">
        {events.length === 0 ? (
          <div className="text-center py-10 card" style={{gridColumn: '1/-1'}}>
             <p className="text-muted text-lg">No events found in the database. Add some to get started!</p>
          </div>
        ) : (
          events.map(event => {
            const isRSVPed = user && event.attendees.includes(user._id);
            const dateObj = new Date(event.date);
            const dateStr = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
            const timeStr = dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

            return (
              <div key={event._id} className="card event-card-modern overflow-hidden p-0 flex flex-col h-full">
                <div className="event-card-image relative" style={{height: '200px'}}>
                   <img 
                    src={event.imageUrl || event.image || '/kec-campus.png'} 
                    alt={event.title} 
                    style={{width: '100%', height: '100%', objectFit: 'cover'}} 
                   />
                   {event.isUpdated && (
                     <div className="absolute top-4 left-4">
                       <span className="event-badge bg-secondary">Updated Event</span>
                     </div>
                   )}
                   {user?.role === 'staff' && (
                     <button 
                        className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md text-primary hover:text-secondary transition-colors"
                        onClick={() => openEditModal(event)}
                     >
                        <Edit2 size={18} />
                     </button>
                   )}
                </div>
                
                <div className="event-card-content p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-1 text-xs font-bold text-accent uppercase tracking-tighter mb-2">
                    <Calendar size={14} /> {dateStr} • <Clock size={14} /> {timeStr}
                  </div>
                  <h3 className="heading-3 mb-3">{event.title}</h3>
                  <p className="text-muted text-sm leading-relaxed mb-6 line-clamp-3">{event.description}</p>
                  
                  <div className="mt-auto pt-4 border-t flex justify-between items-center">
                    <div className="flex flex-col">
                        <span className="text-xs text-muted flex items-center gap-1"><MapPin size={12}/> {event.location}</span>
                        <span className="text-xs font-semibold text-primary mt-1">{event.attendees.length} Attending</span>
                    </div>
                    <button 
                      className={`btn ${isRSVPed ? 'btn-secondary' : 'btn-primary'}`}
                      style={{padding: '0.5rem 1rem', fontSize: '0.85rem'}}
                      onClick={() => handleRSVP(event._id)}
                      disabled={isRSVPed}
                    >
                      {isRSVPed ? 'Going ✓' : 'RSVP Now'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Events;
