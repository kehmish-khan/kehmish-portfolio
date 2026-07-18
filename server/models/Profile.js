const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, default: 'Kehmish Khan' },
    title: { type: String, default: 'MERN Stack Developer | AI Student | Automation Builder' },
    bio: {
      type: String,
      default:
        'I build full-stack web apps, automate workflows with n8n, and explore AI-powered solutions.',
    },
    about: {
      type: String,
      default:
        'I am a developer focused on the MERN stack, automation systems, and practical AI tooling. I enjoy turning ideas into clean, reliable products.',
    },
    education: {
      type: String,
      default: 'Computer Science / Software Development student exploring AI and automation.',
    },
    goals: {
      type: String,
      default: 'Build production-ready apps, master automation + AI agents, and ship useful tools.',
    },
    learning: [{ type: String }],
    timeline: [
      {
        year: String,
        title: String,
        description: String,
      },
    ],
    avatar: { type: String, default: '' },
    resumeUrl: { type: String, default: '/resume.pdf' },
    social: {
      github: { type: String, default: 'https://github.com/kehmish-khan' },
      linkedin: { type: String, default: 'https://www.linkedin.com/in/kehmish-khan-54191933a/' },
      twitter: { type: String, default: '' },
      email: { type: String, default: 'kehmishkhan@gmail.com' },
    },
    typingSkills: {
      type: [String],
      default: ['MERN Stack', 'n8n Automation', 'REST APIs', 'AI Agents', 'React', 'Node.js'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Profile', profileSchema);
