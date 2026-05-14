const express = require('express');
const router = express.Router();
const { getUserProfile, updateUserProfile, getUsers, uploadResume } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const multer = require('multer');
const path = require('path');

// Multer Storage for Resumes
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Ensure the directory exists
  },
  filename: (req, file, cb) => {
    cb(null, `resume_${req.user._id}${path.extname(file.originalname)}`);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const filetypes = /pdf|doc|docx/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    if (extname) return cb(null, true);
    cb(new Error('Only .pdf, .doc, and .docx files are allowed!'));
  }
});

router.route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);

router.post('/resume', protect, upload.single('resume'), uploadResume);

router.route('/')
  .get(protect, getUsers);

module.exports = router;
