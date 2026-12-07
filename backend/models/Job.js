import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  company: { type: String, required: true, trim: true },
  location: { type: String, required: true, trim: true },
  jobType: { type: String, enum: ['Full-time', 'Part-time', 'Contract', 'Internship'], default: 'Full-time' },
  experienceLevel: { type: String, enum: ['Fresher', 'Entry-level', 'Mid-level', 'Senior'], default: 'Entry-level' },
  salary: { type: String, default: 'Not disclosed' },
  description: { type: String, required: true },
  skills: [{ type: String }],
  recruiter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

jobSchema.index({ title: 'text', company: 'text', description: 'text', skills: 'text' });
export default mongoose.model('Job', jobSchema);
