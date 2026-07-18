const express = require('express');
const { getProfile, updateProfile } = require('../controllers/profileController');
const { protect, adminOnly } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

router.get('/', getProfile);
router.put('/', protect, adminOnly, upload.single('avatar'), updateProfile);

module.exports = router;
