<div align="center">

# ACE Interview AI

### Turn your resume into an interview-ready strategy.

An AI-powered interview preparation platform that analyzes your resume, personal introduction, and target job description to build a focused preparation roadmap — and generate a tailored resume PDF.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Try%20ACE%20Interview%20AI-6C63FF?style=for-the-badge)](https://aceinterview-ai-frontend.onrender.com/)
[![GitHub](https://img.shields.io/badge/GitHub-Source%20Code-181717?style=for-the-badge&logo=github)](https://github.com/sidhantkumar182/aceinterview-ai)

</div>

---

## ✨ About the Project

Preparing for an interview takes more than reading common questions. You need to understand how your experience aligns with a role, identify the skills you need to strengthen, and prepare answers that reflect your background.

**ACE Interview AI** brings these steps together. Upload your resume, add a short self-description, and paste the job description. The platform uses the **Google Gemini API** to generate a personalized interview report based on the information you provide.

The report helps you understand your job-profile match, practice technical and behavioral questions, identify skill gaps, and follow a day-wise preparation plan. You can also generate a job-tailored, ATS-friendly resume and download it as a PDF.

## 🚀 Features

| Feature | What it does |
|---|---|
| **User authentication** | Register, log in, and access your own interview workspace. |
| **Resume-based analysis** | Extracts text from an uploaded PDF resume for AI analysis. |
| **Personalized interview report** | Combines your resume, self-description, and job description to generate a role-specific report. |
| **Profile match score** | Provides an AI-generated score from 0–100 to estimate alignment with the target role. |
| **Technical interview preparation** | Generates technical questions, the interviewer's intention, and guidance for answering. |
| **Behavioral interview preparation** | Helps you prepare for behavioral questions with intent and answer guidance. |
| **Skill-gap analysis** | Highlights skills to improve and classifies their severity as low, medium, or high. |
| **Day-wise preparation plan** | Creates a structured plan with daily focus areas and actionable tasks. |
| **Saved interview reports** | Stores reports so you can revisit your preparation. |
| **Resume PDF generation** | Generates a professional, ATS-friendly resume tailored to the target job and downloads it as a PDF. |

## 🧭 How It Works

1. **Sign up or log in** to your account.
2. **Upload your resume** in PDF format.
3. **Enter your self-description** to provide additional context about your background and strengths.
4. **Paste the job description** for the role you want to apply for.
5. **Generate your interview report** with Gemini-powered analysis.
6. **Review your results** — match score, technical questions, behavioral questions, skill gaps, and preparation plan.
7. **Generate and download your tailored resume PDF** when you're ready.

## 🖼️ Project Preview

### 1. User Registration
<img width="1463" height="912" alt="register" src="https://github.com/user-attachments/assets/b69d5eb5-a116-4c40-b2ad-1535973bc14d" />


### 2. Create Your Interview Strategy
<img width="1859" height="907" alt="INPUTS" src="https://github.com/user-attachments/assets/015874bd-bbbf-420f-ae43-4e7f8165f6fd" />


### 3. Personalized Preparation Roadmap
<img width="1910" height="913" alt="prep_roadmap" src="https://github.com/user-attachments/assets/b144b52d-2e8c-4bd6-85e6-960529abda06" />


### 4. Technical Interview Questions
<img width="1643" height="885" alt="Q A" src="https://github.com/user-attachments/assets/6fa9e5a8-0270-4363-9f92-9fd41b41a1f0" />



## 🛠️ Tech Stack

### Frontend
- **React 19** — Component-based user interface
- **Vite** — Development server and build tooling
- **React Router 7** — Client-side routing
- **Sass** — Styling
- **Axios** — HTTP requests to the backend

### Backend
- **Node.js** — JavaScript runtime
- **Express 5** — REST API
- **MongoDB & Mongoose** — Data persistence and schemas
- **JWT** — Authentication
- **bcryptjs** — Password hashing
- **Multer** — Resume file upload handling
- **pdf-parse** — Extracting text from uploaded PDF resumes

### AI & PDF
- **Google Gemini API** (@google/genai) — Interview report and tailored resume content generation
- **Zod** and **zod-to-json-schema** — Structured AI response schema
- **Puppeteer** — Rendering generated resume HTML into PDF

### Deployment
- **Render** — Frontend and backend hosting

## 🏗️ Architecture

~~~text
Candidate
   |
   v
React + Vite Frontend
   |
   |  Authenticated API requests
   v
Node.js + Express Backend
   |
   +---- MongoDB (users and interview reports)
   |
   +---- PDF Parsing (uploaded resume)
   |
   +---- Google Gemini API
   |        |
   |        +---- Interview report
   |        +---- Tailored resume HTML
   |
   +---- Puppeteer (HTML to PDF)
            |
            v
       Downloadable PDF
~~~

## 📁 Project Structure

~~~text
aceinterview-ai/
├── Backend/
│   ├── server.js
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── config/
│       │   └── database.js
│       ├── controllers/
│       ├── middlewares/
│       ├── models/
│       ├── routes/
│       │   ├── auth.routes.js
│       │   └── interview.routes.js
│       └── services/
│           └── ai.service.js
│
├── Frontend/
│   ├── package.json
│   └── src/
│       ├── App.jsx
│       ├── app.routes.jsx
│       ├── features/
│       │   ├── auth/
│       │   └── interview/
│       └── main.jsx
│
└── README.md
~~~

## ⚙️ Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js and npm
- A MongoDB database (local instance or MongoDB Atlas)
- A Google Gemini API key

### 1. Clone the repository

~~~bash
git clone https://github.com/sidhantkumar182/aceinterview-ai.git
cd aceinterview-ai
~~~

### 2. Set up the backend

Create a .env file inside the Backend/ directory:

~~~env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_GENAI_API_KEY=your_gemini_api_key
~~~

Install dependencies and start the backend:

~~~bash
cd Backend
npm install
npm run dev
~~~

The backend development script starts nodemon server.js.

### 3. Set up the frontend

Open a **second terminal** from the project root:

~~~bash
cd Frontend
npm install
npm run dev
~~~

Vite will display the local development URL in your terminal (usually http://localhost:5173).

> Make sure the frontend API configuration points to your local backend and that the backend CORS configuration allows your frontend origin.

## 🔑 Environment Variables

The backend expects the following environment variables:

| Variable | Description |
|---|---|
| PORT | Port on which the Express server listens (defaults to 3000). |
| MONGO_URI | MongoDB connection string. |
| JWT_SECRET | Secret used to sign and verify authentication tokens. |
| GOOGLE_GENAI_API_KEY | API key used to access Google Gemini. |

**Security:** Never commit your .env file, API keys, database credentials, or JWT secret to GitHub. Configure production secrets through your hosting provider's environment settings.

## 📡 API Overview

All interview routes are mounted under /api/interview. Interview endpoints require authentication.

### Authentication — /api/auth

| Method | Endpoint | Description |
|---|---|---|
| POST | /register | Register a new user. |
| POST | /login | Log in with email and password. |
| GET | /logout | Log out and clear the authentication token. |
| GET | /get-me | Get the currently authenticated user's details. |

### Interview — /api/interview

| Method | Endpoint | Description |
|---|---|---|
| POST | / | Upload a resume and generate an interview report. |
| GET | / | Get interview reports for the authenticated user. |
| GET | /report/:interviewId | Get a specific interview report. |
| POST | /resume/pdf/:interviewReportId | Generate and download a tailored resume PDF. |

## 📄 PDF Generation & Deployment Notes

ACE Interview AI uses Puppeteer to convert the AI-generated resume HTML into a downloadable PDF.

The backend uses the locally installed Chrome executable on Windows:

~~~text
C:\Program Files\Google\Chrome\Application\chrome.exe
~~~

You can override this path with PUPPETEER_EXECUTABLE_PATH.

For the Render backend deployment, configure Puppeteer's browser cache directory:

~~~env
PUPPETEER_CACHE_DIR=/opt/render/project/src/Backend/.cache/puppeteer
~~~

Use this **Build Command** for the backend service:

~~~bash
npm install && npx puppeteer browsers install chrome
~~~

Use this **Start Command**:

~~~bash
node server.js
~~~

The Windows-specific Chrome path is selected only on Windows. On Render (Linux), Puppeteer uses the Chrome browser installed during the build.

## ☁️ Live Application

- **Frontend:** [ACE Interview AI — Live Demo](https://aceinterview-ai-frontend.onrender.com/)
- **Backend:** [ACE Interview AI API](https://aceinterview-ai-backend.onrender.com)
- **Source Code:** [GitHub Repository](https://github.com/sidhantkumar182/aceinterview-ai)

The first request to a hosted service may take a little longer if the service needs to wake up.

## 🧪 Notes & Limitations

- The quality of AI-generated results depends on the clarity and completeness of the resume, self-description, and job description.
- Match scores and preparation recommendations are AI-generated estimates, not guarantees of interview outcomes.
- Always review AI-generated resume content for accuracy before submitting it to an employer.
- Do not upload sensitive information that you do not want processed by the application.

## 🛣️ Future Scope

Ideas for future development include:

- Interactive mock interview sessions
- More detailed preparation progress tracking
- Additional resume templates and customization
- Enhanced report export and sharing
- More robust validation, error handling, and testing

## 👨‍💻 Author

**Sidhant Kumar**

- GitHub: [@sidhantkumar182](https://github.com/sidhantkumar182)

---

<div align="center">

### If ACE Interview AI helps you, consider giving the repository a ⭐

**Built to make interview preparation more focused, practical, and accessible.**

</div>
