import Task from '../models/Task.js';
import User from '../models/User.js';
import Project from '../models/Project.js';

export const createTask = async (req, res, next) => {
  try {
    const { title, description, assigneeEmail, dueDate, priority } = req.body;
    const projectId = req.params.id;
    const project = await Project.findById(projectId);
    if (!project) throw new Error('Project not found');

    let assignee;
    if (assigneeEmail) {
      assignee = await User.findOne({ email: assigneeEmail });
      if (!assignee) throw new Error('Assignee not found');
    }

    const task = await Task.create({
      project: projectId,
      title,
      description,
      assignee: assignee?._id,
      dueDate,
      priority
    });

    // Notification to assignee
    if (assignee) {
      assignee.notifications.unshift({
        message: `New task assigned: ${title}`,
        type: 'task'
      });
      await assignee.save();
    }

    res.redirect(`/projects/${projectId}`);
  } catch (e) { next(e); }
};

export const updateTaskStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    await Task.updateOne({ _id: req.params.taskId }, { status });
    res.redirect('back');
  } catch (e) { next(e); }
};
