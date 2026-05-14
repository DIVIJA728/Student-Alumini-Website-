const express = require('express');
const router = express.Router();
const { getEvents, createEvent, rsvpEvent, updateEvent } = require('../controllers/eventController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(getEvents)
  .post(protect, createEvent);

router.post('/:id/rsvp', protect, rsvpEvent);
router.put('/:id', protect, updateEvent);

module.exports = router;
