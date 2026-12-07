# HireHub — MERN Job Portal

A learning-friendly full-stack job portal inspired by the feature set and architecture of the referenced JobConnect repository. This is an original implementation, not a copy of its source code.

## Features
- Candidate and recruiter registration/login with JWT authentication and bcrypt password hashing
- Role-based route protection
- Browse jobs with keyword, location, job type and experience filters
- Recruiters can create, edit and delete their own job listings
- Candidates can apply with a resume URL and cover note
- Candidates can track application status
- Recruiters can review applicants and update status (Pending / Shortlisted / Rejected / Hired)
- Responsive React interface with demo seed jobs

## Stack
React + Vite, React Router, Axios, Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs.

## Requirements
- Node.js 18+
- MongoDB running locally or a MongoDB Atlas connection string

## Setup

### 1. Backend
```bash
cd backend
cp .env.example .env
# Set MONGO_URI and JWT_SECRET in .env
npm install
npm run dev
```
API: `http://localhost:5000/api`

### 2. Frontend (new terminal)
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Frontend: `http://localhost:5173`

## Demo workflow
1. Register one account as **Recruiter**, then post a job from the Recruiter dashboard.
2. Register another account as **Candidate**, browse jobs and apply.
3. Sign back in as the recruiter to review applicants and update their status.

## Important
- Resume upload is represented by a resume URL field in this starter project. For production, integrate secure file storage such as Cloudinary or S3 and validate file type/size.
- Never use the example JWT secret in production.
- Add rate limiting, email verification, password reset, tests and audit logging before production deployment.
- This project uses user-provided job data; it does not fetch live vacancies from external job boards.

## Main API
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create candidate/recruiter account |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/me` | Logged in | Current user |
| GET | `/api/jobs` | Public | Search/filter jobs |
| GET | `/api/jobs/:id` | Public | Job details |
| POST | `/api/jobs` | Recruiter | Create job |
| PUT | `/api/jobs/:id` | Owner recruiter | Update job |
| DELETE | `/api/jobs/:id` | Owner recruiter | Delete job |
| POST | `/api/applications/:jobId` | Candidate | Apply to job |
| GET | `/api/applications/mine` | Candidate | My applications |
| GET | `/api/applications/recruiter` | Recruiter | Applications to my jobs |
| PATCH | `/api/applications/:id/status` | Recruiter owner | Update application status |

## Suggested next improvements
- Admin role and moderation dashboard
- PDF/DOC resume upload with Multer + Cloudinary
- Email notifications and interview scheduling
- Pagination, saved jobs and analytics
- Unit/API tests and Docker deployment
