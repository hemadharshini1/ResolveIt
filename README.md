# ResolveIt – MERN Complaint Management System

ResolveIt is a full-stack complaint management application. Users can register, sign in, submit complaints, view their complaint history, search and filter records, edit open complaints, and delete their own records. An administrator account can review all complaints and update their status.

## Features
- User registration and login with hashed passwords and JWT authentication.
- MongoDB persistence using Mongoose models.
- Create, read, update and delete complaint workflows.
- Complaint categories and Low / Medium / High priority.
- Status tracking: Open, In Progress, Resolved and Rejected.
- Dashboard summary cards, search and status filters.
- Authorization: users can access only their own complaints; admin users can manage all complaints.
- Server-side validation, centralized error handling, rate limiting and JSON request-size limit.
- Responsive React interface.

## Technology stack
- Frontend: React 18, Vite, Axios, Lucide React, CSS.
- Backend: Node.js, Express.js.
- Database: MongoDB, Mongoose.
- Security: bcryptjs password hashing, JSON Web Tokens, express-validator, express-rate-limit.

## Architecture
```text
ResolveIt-MERN/
  client/
    src/
      App.jsx          # Screens, state and user workflows
      api.js           # Axios client and JWT header
      styles.css
      main.jsx
  server/
    src/
      config/db.js
      controllers/     # Request handling and business logic
      middleware/      # Authentication and error handling
      models/          # User and Complaint schemas
      routes/          # API endpoints and validation
      app.js
      server.js
```

## Prerequisites
- Node.js 18 or newer and npm.
- MongoDB Community Server running locally, or a MongoDB Atlas connection string.

## Setup and run
1. Open this project folder in VS Code.
2. Install root and application dependencies:
   ```bash
   npm install
   npm run install:all
   ```
3. Copy `server/.env.example` to `server/.env`.
4. Set `MONGO_URI` to your MongoDB connection string. Set `JWT_SECRET` to a long random secret. Keep `.env` private and never commit it.
5. Start both applications from the project root:
   ```bash
   npm run dev
   ```
6. Open the Vite URL printed in the terminal (normally `http://localhost:5173`). The API runs on `http://localhost:5000`.

Optional frontend environment file `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

## API overview
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| POST | `/api/auth/register` | Register account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/complaints` | List accessible complaints |
| GET | `/api/complaints/stats` | Dashboard statistics |
| POST | `/api/complaints` | Create complaint |
| PATCH | `/api/complaints/:id` | Edit complaint / admin status update |
| DELETE | `/api/complaints/:id` | Delete complaint |

Protected endpoints require `Authorization: Bearer <JWT>`.

## Manual test checklist
- [ ] Register a new user with a valid name, email and password (8+ characters).
- [ ] Try registering the same email again; expect a conflict response.
- [ ] Sign in with correct credentials; try an incorrect password.
- [ ] Submit a complaint with valid details.
- [ ] Try too-short title/description values; expect validation errors.
- [ ] Confirm the complaint appears in the dashboard after refresh.
- [ ] Search for a complaint and filter by status.
- [ ] Edit an open complaint and delete a complaint you own.
- [ ] Create a second account and verify it cannot view or modify the first account's complaints.
- [ ] Verify unauthenticated API calls are rejected.
- [ ] Verify the health endpoint returns `{ "status": "ok" }`.

## Administrator workflow
New registrations intentionally receive the `user` role. For a local assessment demonstration, create a normal account first, then promote it manually in your local MongoDB database:
```javascript
db.users.updateOne(
  { email: "your-admin-email@example.com" },
  { $set: { role: "admin" } }
)
```
Sign out and sign in again to receive a token for the administrator account. Do not expose an admin-creation endpoint in a public deployment.

## Screenshots / Demo

### 1. User Registration
![ResolveIt Registration](docs/screenshots/register.png)

### 2. User Login
![ResolveIt Login](docs/screenshots/signin.png)

### 3. Dashboard
![ResolveIt Dashboard](docs/screenshots/dashboard.png)

### 4. Complaint Management
![ResolveIt Complaint Management](docs/screenshots/compaint.png)

### 5. Complaint Progress
![ResolveIt Complaint Progress](docs/screenshots/progress.png)

### 6. Database Integration
![ResolveIt Database](docs/screenshots/db.png)

### Demo Video
A demonstration video will be added when available.
If you record a demo, add the public demo URL here. Do not add placeholder or fabricated screenshots/URLs.

## Code0 usage documentation (complete this from your real session)
The assessment requires use of the Code0 VS Code extension and documentation of 3–5 development activities. Use Code0 while working on this project, then replace the prompts below with the exact activity you performed. Do not claim an activity you did not perform.

### Activity 1 – Project structure
- Prompt / task given to Code0: [Paste the actual prompt used]
- How Code0 helped: [Describe the generated suggestion or explanation]
- Independent verification: [Explain how you checked the files, imports and app startup]
- Final outcome: [Record what worked and any changes you made]

### Activity 2 – Backend API and database
- Prompt / task given to Code0: [Paste the actual prompt used]
- How Code0 helped: [Describe the actual help]
- Independent verification: [Test the API and confirm the document was stored in MongoDB]
- Final outcome: [Record the result]

### Activity 3 – Authentication and validation
- Prompt / task given to Code0: [Paste the actual prompt used]
- How Code0 helped: [Describe the actual help]
- Independent verification: [Test valid login, invalid login and validation errors]
- Final outcome: [Record the result]

### Activity 4 – Frontend integration
- Prompt / task given to Code0: [Paste the actual prompt used]
- How Code0 helped: [Describe the actual help]
- Independent verification: [Test create, list, edit and delete from the browser]
- Final outcome: [Record the result]

### Activity 5 – Debugging and responsive UI (optional)
- Prompt / task given to Code0: [Paste the actual prompt used]
- How Code0 helped: [Describe the actual help]
- Independent verification: [Reproduce the issue, apply a fix and retest desktop/mobile widths]
- Final outcome: [Record the result]

## Known limitations
- This assessment version does not include email notifications, file attachments, pagination or automated test suites.
- Administrator promotion is a manual local-database step for demonstration.
- JWT is stored in localStorage in this demo. A production deployment should consider secure, HttpOnly cookies, refresh-token strategy, stricter CORS configuration, HTTPS and security review.
- No demo credentials or fabricated complaint data are included.

## Assessment note
Review and understand the code, run the application, complete the manual tests, capture real screenshots, and complete the Code0 activity log before submitting. You should be able to explain the authentication flow, route protection, schema design and CRUD operations during a technical discussion.
