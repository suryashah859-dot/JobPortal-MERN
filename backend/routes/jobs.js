import { Router } from 'express';
import Job from '../models/Job.js';
import { protect, allow } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { q, location, jobType, experienceLevel, page = 1, limit = 12 } = req.query;
    const filter = {};
    if (q) filter.$or = [
      { title: { $regex: q, $options: 'i' } }, { company: { $regex: q, $options: 'i' } },
      { description: { $regex: q, $options: 'i' } }, { skills: { $in: [new RegExp(q, 'i')] } }
    ];
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (jobType) filter.jobType = jobType;
    if (experienceLevel) filter.experienceLevel = experienceLevel;
    const p = Math.max(1, Number(page)), size = Math.min(50, Math.max(1, Number(limit)));
    const [jobs, total] = await Promise.all([
      Job.find(filter).populate('recruiter', 'name').sort({ createdAt: -1 }).skip((p - 1) * size).limit(size),
      Job.countDocuments(filter)
    ]);
    res.json({ jobs, total, page: p, pages: Math.ceil(total / size) });
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id).populate('recruiter', 'name');
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json({ job });
  } catch (e) { next(e); }
});

router.post('/', protect, allow('recruiter'), async (req, res, next) => {
  try {
    const job = await Job.create({ ...req.body, recruiter: req.user._id });
    res.status(201).json({ job });
  } catch (e) { next(e); }
});

router.put('/:id', protect, allow('recruiter'), async (req, res, next) => {
  try {
    const job = await Job.findOneAndUpdate({ _id: req.params.id, recruiter: req.user._id }, req.body, { new: true, runValidators: true });
    if (!job) return res.status(404).json({ message: 'Job not found or not owned by you' });
    res.json({ job });
  } catch (e) { next(e); }
});

router.delete('/:id', protect, allow('recruiter'), async (req, res, next) => {
  try {
    const job = await Job.findOneAndDelete({ _id: req.params.id, recruiter: req.user._id });
    if (!job) return res.status(404).json({ message: 'Job not found or not owned by you' });
    res.json({ message: 'Job deleted' });
  } catch (e) { next(e); }
});

export default router;
