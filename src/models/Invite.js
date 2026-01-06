import mongoose from 'mongoose';

const inviteSchema = new mongoose.Schema(
  {
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    email: { type: String, required: true, lowercase: true },
    token: { type: String, required: true },
    expiresAt: { type: Date, required: true },
    accepted: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model('Invite', inviteSchema);
