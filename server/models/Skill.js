const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Programming', 'Frontend', 'Backend', 'Database', 'Automation', 'Tools'],
      required: true,
    },
    level: { type: Number, min: 0, max: 100, default: 70 },
    icon: { type: String, default: '' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Skill', skillSchema);
