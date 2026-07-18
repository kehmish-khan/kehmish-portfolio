const Project = require('../models/Project');

const getProjects = async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.featured === 'true') filter.featured = true;
    if (req.query.search) {
      filter.$or = [
        { title: { $regex: req.query.search, $options: 'i' } },
        { description: { $regex: req.query.search, $options: 'i' } },
        { techStack: { $regex: req.query.search, $options: 'i' } },
      ];
    }
    const projects = await Project.find(filter).sort({ featured: -1, order: 1, createdAt: -1 });
    res.json({ success: true, projects });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const createProject = async (req, res) => {
  try {
    const data = { ...req.body };
    if (typeof data.techStack === 'string') {
      data.techStack = data.techStack.split(',').map((t) => t.trim()).filter(Boolean);
    }
    if (typeof data.featured === 'string') data.featured = data.featured === 'true';
    if (req.file) data.imageUrl = `/uploads/${req.file.filename}`;
    const project = await Project.create(data);
    res.status(201).json({ success: true, project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateProject = async (req, res) => {
  try {
    const data = { ...req.body };
    if (typeof data.techStack === 'string') {
      data.techStack = data.techStack.split(',').map((t) => t.trim()).filter(Boolean);
    }
    if (typeof data.featured === 'string') data.featured = data.featured === 'true';
    if (req.file) data.imageUrl = `/uploads/${req.file.filename}`;
    const project = await Project.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getProjects, getProject, createProject, updateProject, deleteProject };
