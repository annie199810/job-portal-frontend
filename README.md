# JobSphere - Frontend

Built with React.js (MERN Stack)

## Features
- 🔐 JWT Authentication (Job Seeker, Employer, Admin roles)
- 🌙 Dark / Light Theme Toggle
- 🔍 Advanced Job Search with multiple filters
- ❤️ Save Jobs
- 📋 Application Tracking with status timeline
- 📊 Role-based Dashboards
- 👥 Employer Applicant Management
- 🛡️ Admin Panel (Users, Jobs, Messages)
- 📱 Responsive Design
- 📬 Contact Form

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Set:
```
REACT_APP_API_URL=http://localhost:5000/api
```

For production, set this to your Render backend URL.

### 3. Run the App
```bash
npm start
```

App runs on `http://localhost:3000`

### 4. Build for Production
```bash
npm run build
```

## Pages
- `/` — Home with search, categories, featured jobs
- `/jobs` — Browse jobs with filters
- `/jobs/:id` — Job detail & apply
- `/login` — Login
- `/register` — Register (Job Seeker / Employer)
- `/profile` — Edit profile & change password
- `/my-applications` — Application tracker
- `/saved-jobs` — Saved jobs
- `/post-job` — Post a job (employer)
- `/dashboard/jobseeker` — Job seeker dashboard
- `/dashboard/employer` — Employer dashboard
- `/dashboard/admin` — Admin panel
- `/about` — About page
- `/contact` — Contact form

## Deployment (Netlify)
1. Push frontend to a separate GitHub repo
2. Connect to Netlify
3. Build command: `npm run build`
4. Publish directory: `build`
5. Add environment variable: `REACT_APP_API_URL=https://your-backend.onrender.com/api`

## Tech Stack
- React 18
- React Router DOM v6
- Axios
- React Hot Toast
- React Icons
- CSS Variables for theming
