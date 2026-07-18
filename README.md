# Kehmish Khan — Portfolio (MERN)

Full-stack portfolio with a public site, JWT authentication, and an admin CMS.

## Features

- **Public site:** Home (hero + typing), About, Skills, Experience domains, Projects (search + filters), Contact
- **Auth:** Register / Login / Forgot password, JWT + bcrypt, protected admin routes
- **Admin dashboard:** CRUD for projects, skills, experience, messages, and profile
- **Extras:** Dark/light mode, Framer Motion, toast notifications, loading skeletons, SEO meta, responsive layout

## Stack

- React (Vite) + React Router + Framer Motion
- Express + MongoDB (Mongoose)
- JWT, bcrypt, Multer, Nodemailer

## Setup

### 1. Prerequisites

- Node.js 18+
- MongoDB optional — the app defaults to an in-memory database for local demos

### 2. Install

```bash
cd portfolio
npm run install:all
```

### 3. Environment

`server/.env` is ready for local demos (`USE_MEMORY_DB=true`). For a real MongoDB install:

```env
USE_MEMORY_DB=false
MONGODB_URI=mongodb://127.0.0.1:27017/portfolio
```

Client (`client/.env`):

```env
VITE_API_URL=http://localhost:5000/api
```

Optional SMTP fields enable contact email notifications.

### 4. Seed / admin login

Demo content auto-seeds on server start when the DB is empty.

- Email: `admin@kehmish.dev`
- Password: `Admin@12345`

Manual re-seed: `npm run seed`

### 5. Run

Terminal 1:

```bash
npm run dev:server
```

Terminal 2:

```bash
npm run dev:client
```

- Site: http://localhost:5173  
- Admin: http://localhost:5173/login  
- API: http://localhost:5000/api/health  

## Project structure

```
portfolio/
├── client/          # React frontend
└── server/          # Express API
```

## API overview

| Area | Endpoints |
|------|-----------|
| Auth | `POST /api/auth/register` `login` `logout` `GET /me` `forgot-password` `reset-password` |
| Projects | `GET/POST /api/projects` `PUT/DELETE /api/projects/:id` |
| Skills | `GET/POST /api/skills` `PUT/DELETE /api/skills/:id` |
| Experience | `GET/POST /api/experience` `PUT/DELETE /api/experience/:id` |
| Contact | `POST /api/contact` `GET /api/contact` `PUT /:id/read` `DELETE /:id` |
| Profile | `GET/PUT /api/profile` |

## Notes

- Registration is locked after the first admin exists (unless `ALLOW_REGISTER=true`).
- Contact form includes a honeypot field for basic spam prevention.
- Upload profile/project images via the admin UI (`server/uploads`).
- Put your PDF resume at `client/public/resume.pdf` or set a URL in Profile settings.
