const Event = require('../models/Event');
const User = require('../models/User');
const nodemailer = require('nodemailer');

// @desc    Get all events
// @route   GET /api/events
// @access  Public
const getEvents = async (req, res) => {
  try {
    const events = await Event.find({}).populate('organizer', 'name').sort('-createdAt');
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create an event
// @route   POST /api/events
// @access  Private (Staff/Alumni/Admin only)
const createEvent = async (req, res) => {
  try {
    if (req.user.role !== 'staff') {
        return res.status(403).json({ message: 'Only staff can create events' });
    }

    const { title, description, date, location, imageUrl } = req.body;

    const event = new Event({
      title,
      description,
      date,
      location,
      imageUrl,
      organizer: req.user._id,
      attendees: [],
    });

    const createdEvent = await event.save();

    // Nodemailer Integration for Notifications
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        const users = await User.find({ role: { $in: ['student', 'alumni'] } }).select('email');
        const emailList = users.map(u => u.email).join(', ');

        if (emailList) {
          const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
              user: process.env.EMAIL_USER,
              pass: process.env.EMAIL_PASS
            }
          });

          const mailOptions = {
            from: `"KEC AlumniHub" <${process.env.EMAIL_USER}>`,
            to: emailList,
            subject: 'Invitation to KEC AlumniHub Event',
            text: `Dear Student/Alumni,\n\nYou are invited to participate in our upcoming event organized by Kongu Engineering College AlumniHub.\n\nEvent Name: ${title}\nDate: ${new Date(date).toLocaleString()}\nLocation: ${location}\n\nWe look forward to your participation.`,
          };

          transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
              console.error('Error sending email notification:', error);
            } else {
              console.log('Email notifications sent:', info.response);
            }
          });
        }
      } catch (err) {
        console.error('Failed to fetch users or setup email:', err);
      }
    } else {
      console.log('Skipping email notifications: EMAIL_USER or EMAIL_PASS not configured in .env');
    }

    res.status(201).json(createdEvent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    RSVP to an event
// @route   POST /api/events/:id/rsvp
// @access  Private
const rsvpEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (event) {
      if (event.attendees.includes(req.user._id)) {
        res.status(400).json({ message: 'Already RSVPed' });
        return;
      }
      
      event.attendees.push(req.user._id);
      await event.save();
      res.json({ message: 'RSVP successful' });
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update an event
// @route   PUT /api/events/:id
// @access  Private (Staff/Admin only)
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (event) {
      if (req.user.role !== 'staff') {
        return res.status(403).json({ message: 'Only staff can update events' });
      }

      event.title = req.body.title || event.title;
      event.description = req.body.description || event.description;
      event.date = req.body.date || event.date;
      event.location = req.body.location || event.location;
      event.imageUrl = req.body.imageUrl || event.imageUrl;
      event.isUpdated = true;

      const updatedEvent = await event.save();
      res.json(updatedEvent);
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getEvents, createEvent, rsvpEvent, updateEvent };
