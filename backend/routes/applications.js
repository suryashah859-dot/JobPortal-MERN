import { Router } from 'express';
import Application from '../models/Application.js';
import Job from '../models/Job.js';
import { protect, allow } from '../middleware/auth.js';

const router = Router();

router.post('/:jobId', protect, allow('candidate'), async (req, res, next) => {
  try {
    if (!req.body.resumeUrl) return res.status(400).json({ message: 'Resume URL is required' });
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    const application = await Application.create({ job: job._id, candidate: req.user._id, resumeUrl: req.body.resumeUrl, coverNote: req.body.coverNote || '' });
    res.status(201).json({ application });
  } catch (e) { next(e); }
});

router.get('/mine', protect, allow('candidate'), async (req, res, next) => {
  try {
    const applications = await Application.find({ candidate: req.user._id }).populate('job').sort({ createdAt: -1 });
    res.json({ applications });
  } catch (e) { next(e); }
});

router.get('/recruiter', protect, allow('recruiter'), async (req, res, next) => {
  try {
    const jobs = await Job.find({ recruiter: req.user._id }).select('_id');
    const applications = await Application.find({ job: { $in: jobs.map(j => j._id) } })
      .populate('job', 'title company').populate('candidate', 'name email headline skills').sort({ createdAt: -1 });
    res.json({ applications });
  } catch (e) { next(e); }
});

router.patch('/:id/status', protect, allow('recruiter'), async (req, res, next) => {
  try {
    const allowed = ['Pending', 'Shortlisted', 'Rejected', 'Hired'];
    if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid status' });
    const application = await Application.findById(req.params.id).populate('job');
    if (!application || String(application.job.recruiter) !== String(req.user._id))
      return res.status(404).json({ message: 'Application not found' });
    application.status = req.body.status;
    await application.save();
    res.json({ application });
  } catch (e) { next(e); }
});

export default router;
