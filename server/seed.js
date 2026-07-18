require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User');
const Project = require('./models/Project');
const Skill = require('./models/Skill');
const Experience = require('./models/Experience');
const Profile = require('./models/Profile');

async function seedData() {
  const adminExists = await User.findOne({ email: process.env.ADMIN_EMAIL || 'admin@kehmish.dev' });
  if (adminExists) {
    console.log('Seed skipped — data already present');
    return;
  }

  await User.create({
    name: process.env.ADMIN_NAME || 'Kehmish Khan',
    email: process.env.ADMIN_EMAIL || 'admin@kehmish.dev',
    password: process.env.ADMIN_PASSWORD || 'Admin@12345',
    role: 'admin',
  });

  await Profile.create({
    name: 'Kehmish Khan',
    title: 'MERN Stack Developer | AI Student | Automation Builder',
    bio: 'I build full-stack web apps, automate workflows with n8n, and explore AI-powered solutions.',
    about:
      'I am a developer focused on the MERN stack, automation systems, and practical AI tooling. I enjoy turning ideas into clean, reliable products that solve real problems.',
    education: 'Computer Science student focused on software engineering, AI, and automation.',
    goals: 'Ship production-ready apps, master automation + AI agents, and keep growing as a full-stack engineer.',
    learning: ['Advanced React patterns', 'AI agents', 'System design', 'TypeScript'],
    timeline: [
      {
        year: '2023',
        title: 'Started programming',
        description: 'Learned C++ fundamentals, data structures, and problem-solving.',
      },
      {
        year: '2024',
        title: 'Web development',
        description: 'Dove into HTML, CSS, JavaScript, and the MERN stack.',
      },
      {
        year: '2025',
        title: 'Automation & AI',
        description: 'Built n8n workflows, API integrations, and AI-assisted tools.',
      },
      {
        year: '2026',
        title: 'Portfolio & products',
        description: 'Shipping polished full-stack projects and admin CMS systems.',
      },
    ],
    social: {
      github: 'https://github.com/kehmish-khan',
      linkedin: 'https://www.linkedin.com/in/kehmish-khan-54191933a/',
      twitter: '',
      email: 'kehmishkhan@gmail.com',
    },
    typingSkills: ['MERN Stack', 'n8n Automation', 'REST APIs', 'AI Agents', 'React', 'Node.js'],
  });

  await Skill.insertMany([
    { name: 'C++', category: 'Programming', level: 80 },
    { name: 'Java', category: 'Programming', level: 75 },
    { name: 'JavaScript', category: 'Programming', level: 90 },
    { name: 'HTML', category: 'Frontend', level: 95 },
    { name: 'CSS', category: 'Frontend', level: 90 },
    { name: 'React', category: 'Frontend', level: 88 },
    { name: 'Node.js', category: 'Backend', level: 85 },
    { name: 'Express.js', category: 'Backend', level: 85 },
    { name: 'MongoDB', category: 'Database', level: 82 },
    { name: 'n8n', category: 'Automation', level: 80 },
    { name: 'Git', category: 'Tools', level: 88 },
    { name: 'GitHub', category: 'Tools', level: 88 },
    { name: 'VS Code', category: 'Tools', level: 92 },
    { name: 'Postman', category: 'Tools', level: 85 },
  ]);

  await Experience.insertMany([
    {
      title: 'n8n Automation',
      description: 'Designing workflow automation, API integrations, and AI agent pipelines.',
      technologies: ['n8n', 'Webhooks', 'REST APIs', 'AI agents'],
      duration: 'Ongoing',
      order: 1,
    },
    {
      title: 'Web Development',
      description: 'Building MERN applications with auth, dashboards, and REST APIs.',
      technologies: ['MongoDB', 'Express', 'React', 'Node.js'],
      duration: 'Ongoing',
      order: 2,
    },
    {
      title: 'C++',
      description: 'Practicing data structures, algorithms, and performance-minded coding.',
      technologies: ['C++', 'DSA', 'Problem solving'],
      duration: 'Core foundation',
      order: 3,
    },
    {
      title: 'Java',
      description: 'Working with OOP principles and core Java concepts for solid backend thinking.',
      technologies: ['Java', 'OOP', 'Core Java'],
      duration: 'Core foundation',
      order: 4,
    },
  ]);

  await Project.insertMany([
    {
      title: 'Portfolio CMS',
      description:
        'Full-stack portfolio with public site, JWT auth, and an admin dashboard to manage projects, skills, and messages.',
      techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
      category: 'MERN',
      githubUrl: 'https://github.com',
      liveUrl: 'http://localhost:5173',
      featured: true,
      order: 1,
    },
    {
      title: 'n8n Lead Qualifier',
      description:
        'Automated lead intake workflow that enriches contacts, notifies Slack, and stores results in a spreadsheet.',
      techStack: ['n8n', 'Webhooks', 'APIs'],
      category: 'Automation',
      githubUrl: 'https://github.com',
      featured: true,
      order: 2,
    },
    {
      title: 'Task API in Java',
      description: 'REST-style task manager focused on OOP structure and clean server-side logic.',
      techStack: ['Java', 'OOP'],
      category: 'Java',
      githubUrl: 'https://github.com',
      featured: false,
      order: 3,
    },
    {
      title: 'DSA Practice Kit',
      description: 'A collection of C++ solutions covering arrays, trees, graphs, and recurring interview patterns.',
      techStack: ['C++', 'DSA'],
      category: 'C++',
      githubUrl: 'https://github.com',
      featured: false,
      order: 4,
    },
  ]);

  console.log('Demo data seeded');
  console.log(`Admin: ${process.env.ADMIN_EMAIL || 'admin@kehmish.dev'} / ${process.env.ADMIN_PASSWORD || 'Admin@12345'}`);
}

const runStandalone = require.main === module;

if (runStandalone) {
  (async () => {
    await connectDB();
    await User.deleteMany({});
    await Project.deleteMany({});
    await Skill.deleteMany({});
    await Experience.deleteMany({});
    await Profile.deleteMany({});
    await seedData();
    process.exit(0);
  })().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

module.exports = seedData;
