import Invite from '../models/Invite.js';
import Project from '../models/Project.js';
import transporter from '../config/mail.js';
import { genToken } from '../utils/tokens.js';

export const sendInvite = async (req, res, next) => {
  try {
    const { email } = req.body;
    const project = await Project.findById(req.params.id);
    if (!project) throw new Error('Project not found');

    const token = genToken(16);
    const expiresAt = new Date(Date.now() + 48 * 60 * 60 * 1000);

    await Invite.create({ project: project._id, email, token, expiresAt });

    const url = `${process.env.APP_BASE_URL}/invites/accept?token=${token}`;
    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: email,
      subject: `Invite to join project: ${project.name}`,
      html: `<p>You have been invited to join project <b>${project.name}</b>.</p>
             <p>Click to accept: <a href="${url}">${url}</a></p>
             <p>This link expires in 48 hours.</p>`
    });

    res.redirect(`/projects/${project._id}`);
  } catch (e) { next(e); }
};

export const acceptInvite = async (req, res, next) => {
  try {
    const { token } = req.query;
    const invite = await Invite.findOne({ token });
    if (!invite) throw new Error('Invalid invite');
    if (invite.expiresAt < new Date()) throw new Error('Invite expired');

    await Project.updateOne({ _id: invite.project }, { $addToSet: { members: req.user._id } });
    invite.accepted = true;
    await invite.save();
    res.redirect(`/projects/${invite.project}`);
  } catch (e) { next(e); }
};
