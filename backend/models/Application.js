import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  candidate: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  resumeUrl: { type: String, required: true },
  coverNote: { type: String, default: '' },
  status: { type: String, enum: ['Pending', 'Shortlisted', 'Rejected', 'Hired'], default: 'Pending' }
}, { timestamps: true });

applicationSchema.index({ job: 1, candidate: 1 }, { unique: true });
export default mongoose.model('Application', applicationSchema);
