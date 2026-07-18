const Profile = require('../models/Profile');
const User = require('../models/User');

const getProfile = async (_req, res) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create({});
    }
    res.json({ success: true, profile });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) profile = await Profile.create({});

    const data = { ...req.body };
    if (typeof data.learning === 'string') {
      data.learning = data.learning.split(',').map((t) => t.trim()).filter(Boolean);
    }
    if (typeof data.typingSkills === 'string') {
      data.typingSkills = data.typingSkills.split(',').map((t) => t.trim()).filter(Boolean);
    }
    if (typeof data.social === 'string') {
      try {
        data.social = JSON.parse(data.social);
      } catch {
        /* keep as-is */
      }
    }
    if (typeof data.timeline === 'string') {
      try {
        data.timeline = JSON.parse(data.timeline);
      } catch {
        /* keep as-is */
      }
    }
    if (req.file) {
      data.avatar = `/uploads/${req.file.filename}`;
      if (req.user) {
        await User.findByIdAndUpdate(req.user._id, { avatar: data.avatar });
      }
    }

    Object.assign(profile, data);
    if (data.social) profile.social = { ...profile.social.toObject?.() || profile.social, ...data.social };
    await profile.save();

    res.json({ success: true, profile });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getProfile, updateProfile };
