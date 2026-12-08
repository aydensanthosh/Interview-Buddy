# Interview Buddy

Interview Buddy helps users prepare for job interviews by turning a resume and role description into a personalized report with a match score, practice questions, skill gaps, and a preparation plan.

## Features

- **Account and session management**
  - Register with a username, email, and password; passwords are hashed before storage.
  - Sign in and maintain a one-day JWT session in a cookie.
  - Restore the signed-in user on page load, protect private pages, and log out by invalidating the session token.
- **Personalized interview reports**
  - Submit a PDF resume (up to 10 MB), a job description, and a self-description.
  - Extract resume text from the PDF and send it with the role information to Gemini.
  - Generate a report containing:
    - A resume-to-role match score.
    - Technical and behavioral questions, with each question's intent and a suggested answer.
    - Skill gaps rated low, medium, or high.
    - A day-by-day preparation roadmap with focus areas and tasks.
  - Save generated reports to MongoDB under the account that created them.
- **Report history and detail views**
  - Browse your saved reports, ordered newest first, with the role title, creation date, and match score.
  - Open a report to review its questions, suggested answers, skill gaps, and roadmap.
  - Navigate between report sections and select individual skill gaps.
  - Only the report owner can list or retrieve a report; reports belonging to other accounts are not exposed.
- **Progress and error feedback**
  - Show a progress screen while Gemini prepares a report and return to the form with an error if generation fails.
  - Show loading, empty, and error states for report history and report details.
  - Log API errors on the server. Temporary Gemini service unavailability is returned as HTTP 503 with a retry message and `Retry-After` header.

## Tech stack

- **Frontend:** React, React Router, Axios, Sass, and Vite.
- **Backend:** Node.js, Express, MongoDB with Mongoose, JWT, and bcrypt.
- **Document and AI processing:** `pdf-parse`, Google GenAI, and Zod response-schema generation.

## Requirements

- Node.js and npm.
- A MongoDB instance or connection URI.
- A Google Gemini API key with access to the configured model.

## Local setup

1. Configure the backend environment in `backend/.env`:

   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET_KEY=use_a_long_random_secret
   GOOGLE_GENAI_API_KEY=your_google_genai_api_key
   ```

   Keep real credentials private; do not commit them.

2. Install and start the backend in one terminal:

   ```sh
   cd backend
   npm install
   npm start
   ```

   The API listens on port `3000` and connects to the configured MongoDB database.

3. Install and start the frontend in another terminal:

   ```sh
   cd frontend
   npm install
   npm run dev
   ```

   Open the Vite URL (normally `http://localhost:5173`). The frontend currently calls `http://localhost:3000`, and the backend allows that local frontend origin.

## API overview

Authenticated endpoints use the JWT cookie set at registration or sign-in. The logout endpoint invalidates the token presented in its cookie.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Create an account and start a session. |
| `POST` | `/api/auth/login` | Sign in and start a session. |
| `POST` | `/api/auth/logout` | Invalidate the current cookie token and clear the cookie. |
| `GET` | `/api/auth/get-me` | Restore the current user's account details. |
| `POST` | `/api/interview` | Generate and save a report; send multipart form fields `resume` (PDF), `jobDescription`, and `selfDescription`. |
| `GET` | `/api/interview` | List the signed-in user's report summaries. |
| `GET` | `/api/interview/:interviewId` | Fetch one report owned by the signed-in user. |

## Project layout

- `frontend/` — React application and user interface.
- `backend/` — Express API, authentication, report processing, and database models.
