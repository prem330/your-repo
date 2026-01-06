import Project from '../models/Project.js';
import User from '../models/User.js';
import Task from '../models/Task.js';

// Dashboard: show all projects for logged-in user
export const getDashboard = async (req, res, next) => {
  try {
    const myProjects = await Project.find({
      $or: [{ owner: req.user._id }, { members: req.user._id }]
    }).sort('-createdAt');

    res.render('dashboard', { user: req.user, projects: myProjects });
  } catch (err) {
    next(err);
  }
};

// Create a new project
export const createProject = async (req, res, next) => {
  try {
    const { name, description, startDate, endDate } = req.body;
    if (!name) throw new Error('Project name required');

    const project = await Project.create({
      name,
      description,
      owner: req.user._id,
      startDate,
      endDate,
      members: [req.user._id]
    });

    res.redirect(`/projects/${project._id}`);
  } catch (err) {
    next(err);
  }
};

// View a single project with tasks and members
export const getProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('members', 'name email avatarUrl');
    if (!project) throw new Error('Project not found');

    const tasks = await Task.find({ project: project._id })
      .populate('assignee', 'name email');

    res.render('project', { user: req.user, project, tasks });
  } catch (err) {
    next(err);
  }
};

// Add a member to a project
export const addMember = async (req, res, next) => {
  try {
    const { email } = req.body;
    const member = await User.findOne({ email });
    if (!member) throw new Error('User not found');

    await Project.updateOne(
      { _id: req.params.id },
      { $addToSet: { members: member._id } }
    );

    res.redirect(`/projects/${req.params.id}`);
  } catch (err) {
    next(err);
  }
};
