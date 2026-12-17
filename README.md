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


RESOLVEIT MERN
CODE0 DEVELOPMENT ACTIVITIES REPORT
Submitted by: Hema Dharshini
Project: ResolveIt – Complaint Management System
Technology: MongoDB, Express.js, React.js, Node.js
Development Assistant: Code0 VS Code Extension
1. Introduction
During the development and evaluation of the ResolveIt MERN application, I used the Code0 VS Code extension to understand the existing codebase, analyze application architecture, inspect frontend and backend functionality, review database integration and identify potential issues.
Code0 assisted me in analyzing the existing implementation. I independently inspected the relevant source files and reviewed the findings against the actual project structure.
2. Development Activities
Activity 1: Project Architecture Analysis
 
Objective: Understand the overall structure of the ResolveIt application.
How Code0 helped:
•	Analyzed the project directory structure.
•	Identified the React frontend and Express backend.
•	Explained the application request flow.
•	Identified the major dependencies and application entry points.
Independent verification:
•	Opened the project in VS Code.
•	Inspected the client, server and root directories.
•	Reviewed the root package.json and README.md.
Outcome:
Successfully understood the overall MERN architecture and how the frontend communicates with the backend.
Activity 2: Frontend Analysis
 
Objective: Understand the existing React frontend and user interface.
How Code0 helped:
•	Analyzed the main React application.
•	Identified authentication, dashboard and complaint-management screens.
•	Explained form handling, state management and API communication.
•	Identified frontend limitations and possible improvements.
Independent verification:
•	Inspected client/src/App.jsx.
•	Reviewed the frontend API configuration.
•	Checked the implemented screens and CSS structure.
Outcome:
Identified the existing frontend features, user workflows and areas requiring improvement.

Activity 3: Backend API Analysis
 
Objective: Understand the Express.js backend and REST API implementation.
How Code0 helped:
•	Analyzed API routes and controllers.
•	Explained authentication and authorization middleware.
•	Reviewed complaint CRUD operations.
•	Identified request validation and centralized error handling.
Independent verification:
•	Inspected backend route and controller files.
•	Reviewed authentication middleware.
•	Checked the API endpoint definitions and validation rules.
Outcome:
Successfully understood the backend API architecture and complaint-management operations.
Activity 4: MongoDB Integration and Security Review
 
Objective: Examine database models, authentication and security mechanisms.
How Code0 helped:
•	Analyzed User and Complaint Mongoose models.
•	Explained the relationship between users and complaints.
•	Reviewed password hashing and JWT authentication.
•	Identified potential security improvements.
Independent verification:
•	Inspected Mongoose schemas.
•	Reviewed bcrypt password hashing.
•	Checked JWT authentication middleware and ownership validation.
Outcome:
Understood how application data is stored and protected and identified areas for additional security improvements.
Activity 5: Debugging and Assessment Gap Identification
 
Objective: Identify incomplete functionality and potential issues before submission.
How Code0 helped:
•	Reviewed frontend and backend integration.
•	Identified missing pagination and server-side search.
•	Highlighted missing automated tests and email notifications.
•	Identified authentication-handling and dashboard-statistics gaps.
Independent verification:
•	Compared the analysis with the actual source code.
•	Reviewed the existing API and frontend implementation.
•	Identified which features were implemented, partially implemented or missing.
Outcome:
Prepared a prioritized list of improvements and identified the assessment deliverables requiring attention.
3. Independent Verification
Code0 was used as an AI-assisted development and analysis tool. I independently verified the generated findings by inspecting source files, reviewing application architecture, checking API implementations and examining database models.
I did not blindly accept generated suggestions. The project was kept unchanged during this read-only analysis.
4. Overall Learning and Conclusion
Using Code0 helped me understand the ResolveIt application more efficiently and systematically.
Through these activities, I gained practical experience in:
•	Understanding an existing MERN codebase.
•	Analyzing React frontend architecture.
•	Understanding Express REST APIs.
•	Reviewing MongoDB schemas and database relationships.
•	Identifying security and integration issues.
•	Using AI-assisted tools for software development analysis.
The analysis provided a clear understanding of the existing application and the improvements required before final submission.
Submitted by: Hema Dharshini
Project: ResolveIt MERN Application


## Known limitations
- This assessment version does not include email notifications, file attachments, pagination or automated test suites.
- Administrator promotion is a manual local-database step for demonstration.
- JWT is stored in localStorage in this demo. A production deployment should consider secure, HttpOnly cookies, refresh-token strategy, stricter CORS configuration, HTTPS and security review.
- No demo credentials or fabricated complaint data are included.

## Assessment note
Review and understand the code, run the application, complete the manual tests, capture real screenshots, and complete the Code0 activity log before submitting. You should be able to explain the authentication flow, route protection, schema design and CRUD operations during a technical discussion.
