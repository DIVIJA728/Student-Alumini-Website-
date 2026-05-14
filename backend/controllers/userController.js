const User = require('../models/User');

// @desc    Get user profile (current logged in user)
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      user.name = req.body.name || user.name;
      user.batchYear = req.body.batchYear || user.batchYear;
      user.department = req.body.department || user.department;
      user.bio = req.body.bio || user.bio;
      user.linkedIn = req.body.linkedIn || user.linkedIn;

      if (req.body.skills) user.skills = req.body.skills;
      if (req.body.currentWorkplace) user.currentWorkplace = req.body.currentWorkplace;
      if (req.body.previousWorkplaces) user.previousWorkplaces = req.body.previousWorkplaces;

      const updatedUser = await user.save();
      res.json(updatedUser);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all users (Search/List capability for Staff/Alumni)
// @route   GET /api/users
// @access  Private
const getUsers = async (req, res) => {
  try {
    const filter = {};
    if (req.query.role) filter.role = req.query.role;
    if (req.query.search) {
      filter.$or = [
        { name: { $regex: req.query.search, $options: 'i' } },
        { department: { $regex: req.query.search, $options: 'i' } },
        { 'currentWorkplace.companyName': { $regex: req.query.search, $options: 'i' } },
      ];
    }
    const users = await User.find(filter).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Upload user resume
// @route   POST /api/users/resume
// @access  Private
const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Save the file path/URL to the user's profile
    user.resumeUrl = `/uploads/${req.file.filename}`;
    await user.save();

    res.json({ 
      message: 'Resume uploaded successfully',
      resumeUrl: user.resumeUrl 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getUserProfile, updateUserProfile, getUsers, uploadResume };
