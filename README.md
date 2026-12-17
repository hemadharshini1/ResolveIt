# ResolveIt – MERN Complaint Management System

## 1. Project Description

ResolveIt is a full-stack complaint management application developed using the MERN stack (MongoDB, Express.js, React.js and Node.js).

The application allows users to register, sign in, submit complaints, view their complaint history, search and filter records, edit open complaints and delete their own complaints.

Administrators can review complaints from all users and update complaint statuses through an administrative workflow.

The project demonstrates full-stack development, REST API integration, database operations, authentication, authorization and responsive user interface design.

---

## 2. Features and Functionality

### User Authentication
- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Role-based access control.
- Protected API endpoints.

### Complaint Management
- Create new complaints.
- View submitted complaints.
- Edit open complaints.
- Delete complaints owned by the logged-in user.
- Complaint categories.
- Low, Medium and High priority levels.
- Complaint status tracking:
  - Open
  - In Progress
  - Resolved
  - Rejected

### Dashboard
- Complaint summary statistics.
- Complaint listing.
- Search functionality.
- Status filtering.
- Administrative complaint management.

### Security and Validation
- Password hashing.
- JWT authentication.
- Complaint ownership verification.
- Role-based authorization.
- Server-side request validation.
- Centralized error handling.
- API rate limiting.
- JSON request-size restriction.

### User Interface
- Responsive React interface.
- Registration and login screens.
- Dashboard and complaint management screens.
- Interactive forms and status controls.

---

## 3. Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React 18, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| Password Security | bcryptjs |
| API Communication | Axios, REST API |
| Validation | express-validator |
| API Security | express-rate-limit |
| Logging | Morgan |
| Development Tools | VS Code, Code0, Git, GitHub |

---

## 4. Application Architecture

ResolveIt follows a client-server architecture.

### Project Structure

```text
ResolveIt-MERN/
│
├── client/
│   └── src/
│       ├── App.jsx
│       ├── api.js
│       ├── styles.css
│       └── main.jsx
│
├── server/
│   └── src/
│       ├── config/
│       │   └── db.js
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── app.js
│       └── server.js
│
├── docs/
│   ├── screenshots/
│   └── Code0-Development-Activities-Report.md
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

### Architecture Workflow

1. The React frontend provides the user interface.
2. Axios sends HTTP requests to the Express backend.
3. Express routes receive and process API requests.
4. Controllers handle application operations.
5. Authentication and authorization middleware protect restricted resources.
6. Mongoose communicates with MongoDB Atlas.
7. API responses are returned to the React frontend.

---

## 5. Prerequisites

Before installing the application, ensure the following are available:

- Node.js 18 or later.
- npm.
- Git.
- MongoDB Atlas account or a locally running MongoDB instance.
- VS Code or another code editor.

---

## 6. Setup and Installation

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ResolveIt-MERN
```

### Step 2: Install Dependencies

Install the root dependencies:

```bash
npm install
```

Install the frontend and backend dependencies:

```bash
npm run install:all
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the `server/` directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Replace the placeholder values with your actual configuration.

**Important:**
- Use your own MongoDB Atlas connection string.
- Use a strong, randomly generated JWT secret.
- Never upload your actual `.env` file or database credentials to GitHub.
- Ensure `CLIENT_URL` matches the actual frontend origin.
- If Vite starts on port 5174, configure `CLIENT_URL=http://localhost:5174`.

### Optional Frontend Configuration

If required by the project configuration, create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## 7. Running the Application

From the project root directory, execute:

```bash
npm run dev
```

The development environment should start both the frontend and backend.

### Application URLs

| Component | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |
| API Health Check | http://localhost:5000/api/health |

The frontend port may be 5174 or another available port if the default Vite port is occupied. Use the URL displayed in your terminal.

### Health Check

Open:

```text
http://localhost:5000/api/health
```

Expected response:

```json
{
  "status": "ok",
  "service": "ResolveIt API"
}
```

---

## 8. API Overview

The application exposes the following REST API endpoints.

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API health |
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Retrieve current user |
| GET | `/api/complaints` | Retrieve accessible complaints |
| GET | `/api/complaints/stats` | Retrieve dashboard statistics |
| POST | `/api/complaints` | Create a complaint |
| PATCH | `/api/complaints/:id` | Update complaint information or admin status |
| DELETE | `/api/complaints/:id` | Delete a complaint |

### Authentication

Protected API endpoints require a JWT token in the request header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

Users can manage their own complaints, while authorized administrators can manage complaints across users.

---

## 9. Screenshots and Demonstration

The following screenshots show the actual ResolveIt application interface.

### 9.1 User Registration

![ResolveIt Registration](docs/screenshots/register.png)

### 9.2 User Login

![ResolveIt Login](docs/screenshots/signin.png)

### 9.3 Dashboard

![ResolveIt Dashboard](docs/screenshots/dashboard.png)

### 9.4 Complaint Management

![ResolveIt Complaint Management](docs/screenshots/compaint.png)

### 9.5 Complaint Progress

![ResolveIt Complaint Progress](docs/screenshots/progress.png)

### 9.6 Database Integration

![ResolveIt Database Integration](docs/screenshots/db.png)

*Keep the database screenshot only if it genuinely demonstrates the project's database integration.*

### Project Demonstration Video

A demonstration video link can be added here after recording and uploading the application demonstration.

---

## 10. AI-Assisted Development Experience – Code0

The Code0 VS Code extension was used as an AI-assisted development and codebase analysis tool during the ResolveIt project.

Code0 helped analyze the existing application structure, understand frontend and backend functionality, review database integration, examine authentication mechanisms and identify potential improvements.

The generated analysis was independently verified by inspecting the relevant project source files and application structure.

### Specific Development Activities Using Code0

#### Activity 1: Project Architecture Analysis

**Objective:** Understand the overall structure of the ResolveIt application.

**How Code0 helped:**
- Analyzed the project directory structure.
- Identified the React frontend and Express backend.
- Explained the application request flow.
- Identified major dependencies and application entry points.

**Independent verification:**
- Inspected the client, server and root directories.
- Reviewed the root `package.json`.
- Examined the project configuration and README.

**Outcome:** Gained an understanding of the overall MERN architecture and how the frontend communicates with the backend.

#### Activity 2: Frontend Analysis

**Objective:** Understand the existing React frontend and user interface.

**How Code0 helped:**
- Analyzed the main React application.
- Identified authentication, dashboard and complaint-management screens.
- Explained form handling, state management and API communication.
- Identified frontend limitations and possible improvements.

**Independent verification:**
- Inspected `client/src/App.jsx`.
- Reviewed frontend API configuration.
- Examined the implemented screens and CSS structure.

**Outcome:** Understood the frontend features, user workflows and areas requiring improvement.

#### Activity 3: Backend API Analysis

**Objective:** Understand the Express.js backend and REST API implementation.

**How Code0 helped:**
- Analyzed API routes and controllers.
- Explained authentication and authorization middleware.
- Reviewed complaint CRUD operations.
- Identified request validation and centralized error handling.

**Independent verification:**
- Inspected backend route and controller files.
- Reviewed authentication middleware.
- Checked API endpoint definitions and validation rules.

**Outcome:** Gained an understanding of the backend API architecture and complaint-management operations.

#### Activity 4: MongoDB Integration and Security Review

**Objective:** Examine database models, authentication and security mechanisms.

**How Code0 helped:**
- Analyzed User and Complaint Mongoose models.
- Explained the relationship between users and complaints.
- Reviewed password hashing and JWT authentication.
- Identified potential security improvements.

**Independent verification:**
- Inspected Mongoose schemas.
- Reviewed bcrypt password hashing.
- Checked JWT authentication middleware and complaint ownership validation.

**Outcome:** Understood how application data is stored and protected and identified areas for additional security improvements.

#### Activity 5: Debugging and Assessment Gap Identification

**Objective:** Identify incomplete functionality and potential issues before submission.

**How Code0 helped:**
- Reviewed frontend and backend integration.
- Identified missing pagination and server-side search.
- Highlighted missing automated tests and email notifications.
- Identified authentication-handling and dashboard-statistics gaps.

**Independent verification:**
- Compared the analysis with the actual source code.
- Reviewed the existing API and frontend implementation.
- Identified implemented, partially implemented and missing features.

**Outcome:** Prepared a list of potential improvements and identified areas requiring attention before final submission.

### Independent Verification and Responsible AI Usage

Code0 was used as an AI-assisted analysis tool. Its findings were checked against the actual source code, project structure, API implementation and database models.

The documented Code0 analysis was read-only. It was used to understand and review the existing implementation and did not independently implement or modify the application's features.

---

## 11. Manual Testing Checklist

The following checks can be used to validate the application's functionality.

- [ ] Register a new user with a valid name, email and password.
- [ ] Attempt to register with an already registered email.
- [ ] Sign in using valid credentials.
- [ ] Verify that incorrect passwords are rejected.
- [ ] Submit a complaint with valid information.
- [ ] Verify that invalid or short complaint details are rejected.
- [ ] Confirm that submitted complaints appear on the dashboard.
- [ ] Search for a complaint.
- [ ] Filter complaints by status.
- [ ] Edit an open complaint.
- [ ] Delete a complaint owned by the logged-in user.
- [ ] Verify that a user cannot access another user's complaints.
- [ ] Verify that unauthenticated API requests are rejected.
- [ ] Check the API health endpoint.
- [ ] Verify administrator complaint status management.

---

## 12. Administrator Workflow

Newly registered accounts receive the `user` role by default.

For a local assessment demonstration, an existing account can be promoted to administrator manually through the MongoDB database.

Example MongoDB command:

```javascript
db.users.updateOne(
  { email: "your-admin-email@example.com" },
  { $set: { role: "admin" } }
)
```

Replace the email with the actual account email.

After changing the role, sign out and sign in again to obtain a token reflecting the administrator role.

Administrator promotion is a manual demonstration procedure, not a public registration feature.

---

## 13. Known Limitations and Future Enhancements

The current assessment version has the following limitations:

- No email notifications.
- No complaint file attachments.
- No pagination.
- No automated test suite.
- No dedicated complaint detail and commenting workflow.
- Search is not fully implemented as server-side search.
- JWT is stored in localStorage in this demonstration version.
- Administrator promotion requires a manual database operation.

### Future Enhancements

- Implement server-side pagination and search.
- Add email notifications.
- Support complaint attachments.
- Implement password reset functionality.
- Add automated frontend and backend tests.
- Introduce a dedicated complaint details and commenting workflow.
- Improve authentication using secure HttpOnly cookies and a refresh-token strategy.
- Strengthen production security with HTTPS and additional security middleware.

---

## 14. Security Notes

- Never commit database credentials or secret environment variables.
- Use a strong JWT secret.
- Keep `.env` files excluded from Git.
- Use appropriate database access permissions.
- Configure CORS for trusted frontend origins.
- Do not expose administrative account creation to unauthorized users.
- Perform additional security testing before production deployment.

---

## 15. Conclusion

ResolveIt demonstrates a full-stack complaint management workflow using MongoDB, Express.js, React.js and Node.js.

The project provides practical experience in frontend development, backend API creation, database integration, authentication, authorization, complaint CRUD operations and AI-assisted codebase analysis using Code0.

The project was developed as part of the Software Developer Intern technical assessment.

**Project Name:** ResolveIt – MERN Complaint Management System

**Submitted by:** Hema Dharshini

**GitHub Repository:** https://github.com/hemadharshini1/ResolveIt

