# CareerTrack — Your Career Companion

CareerTrack is a full-stack job application tracking platform built using the MERN stack. It helps students, fresh graduates, and job seekers organize their job applications, monitor recruitment stages, and analyze their career progress through a centralized dashboard.
## Live Demo

CareerTrack is deployed and accessible online.

- **Live Application:** https://career-track-rho.vercel.app
- **Backend API:** https://careertrack-api-3gjm.onrender.com
- **API Health Check:** https://careertrack-api-3gjm.onrender.com/api/health
- **GitHub Repository:** https://github.com/Nusrath-480/CareerTrack

### Deployment

| Component | Hosting Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Source Code | GitHub |

**Note:** The backend uses Render's free tier.
The first request after inactivity may take 50 seconds
or longer due to cold starts.

## 1. Problem Statement

Job seekers often apply to multiple companies through different recruitment platforms. Managing application details, assessment stages, interview updates, and job offers manually can become difficult.

CareerTrack addresses this problem by providing a centralized platform to manage job applications and visualize recruitment progress efficiently.

## 2. Key Features

### Authentication and Security
- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Protected frontend routes
- User-specific application management
- Cross-user data access prevention
- Logout and session handling

### Application Management
- Create new job applications
- View existing applications
- Edit application details
- Delete applications with confirmation
- Store company name, job position, location, application date, job link, and notes
- Track different employment types

### Application Status Tracking
- Applied
- Assessment
- Interview
- Offer
- Rejected
- Withdrawn

### Search and Filtering
- Search by company name, job position, or location
- Filter applications by status
- Filter applications by job type
- Combine search and filters

### Dashboard and Analytics
- Total application statistics
- Application status distribution chart
- Career progress visualization
- Offer rate calculation
- Active application tracking
- Recent applications overview

### User Experience
- Responsive dashboard
- Loading indicators
- Empty states
- Error messages
- Toast notifications
- Confirmation dialogs
- Custom application branding

## 3. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Security | bcryptjs |
| Input Validation | express-validator |
| API Communication | Axios |
| Routing | React Router |
| Data Visualization | Recharts |
| Icons | Lucide React |
| Notifications | React Hot Toast |
| Code Quality | Oxlint |
| Version Control | Git and GitHub |
| Development Assistance | CodeZero VS Code Extension |

## 4. System Architecture

CareerTrack follows a three-tier architecture consisting of
a presentation layer, application layer, and database layer.

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Axios API Client]
    C --> D[Express REST API]
    D --> E[Authentication Middleware]
    E --> F[Input Validation]
    F --> G[Controllers]
    G --> H[Mongoose Models]
    H --> I[(MongoDB Atlas)]
    I --> H
    H --> G
    G --> D
    D --> C
    C --> B
```

### Presentation Layer

The React frontend provides authentication pages, application
management interfaces, dashboard statistics, and analytics.

### Application Layer

The Express backend handles REST API requests, authentication,
authorization, input validation, business logic, and error handling.

### Database Layer

MongoDB stores user accounts and job application records.
Mongoose provides schema definitions, validation, and database operations.

Each application is associated with its owner, ensuring that users
can access only their own application records.

## 5. Project Structure

```text
CareerTrack/
├── client/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── ApplicationForm.jsx
│   │   │   ├── ApplicationTable.jsx
│   │   │   ├── DeleteModal.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── StatsCard.jsx
│   │   │   └── StatusChart.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── useAuth.js
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── applicationController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Application.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── applicationRoutes.js
│   ├── validators/
│   │   ├── authValidator.js
│   │   └── applicationValidator.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── docs/
├── .gitignore
└── README.md
```

## 6. Installation and Setup

### Prerequisites

- Node.js compatible with Vite 8
- npm
- Git
- MongoDB Atlas account or a local MongoDB instance

### Step 1: Clone the Repository

```bash
git clone https://github.com/Nusrath-480/CareerTrack.git

cd CareerTrack
```

Replace `<repository-url>` with the URL of this repository.

### Step 2: Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory using
`.env.example` as a reference.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_jwt_secret
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

Configure your MongoDB connection string and a strong JWT secret.

For MongoDB Atlas, ensure that the database user and network
access settings are configured correctly.

Start the backend:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

Health check endpoint:

```text
http://localhost:5000/api/health
```

### Step 3: Frontend Setup

Open a separate terminal from the project root.

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory.

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

### Step 4: Using the Application

1. Register a new account.
2. Sign in using your credentials.
3. Add a job application.
4. Update its recruitment status.
5. Search and filter applications.
6. View dashboard statistics and analytics.

## 7. REST API Endpoints

### General Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/api/health` | Check API availability |

### Authentication Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |

### Application Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Retrieve user applications |
| POST | `/api/applications` | Create an application |
| GET | `/api/applications/:id` | Retrieve a specific application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

All application endpoints require a valid JWT.

```http
Authorization: Bearer <your_token>
```

### Example Application Request

```json
{
  "company": "Microsoft",
  "position": "Software Engineer Intern",
  "location": "Hyderabad",
  "jobType": "Internship",
  "status": "Applied",
  "appliedDate": "2026-12-18",
  "jobLink": "",
  "notes": "Preparing for the recruitment process."
}
```

## 8. Database Design

### User Collection

| Field | Description |
|---|---|
| name | User's name |
| email | Unique email address |
| password | Hashed password |
| createdAt | Account creation timestamp |
| updatedAt | Last modification timestamp |

### Application Collection

| Field | Description |
|---|---|
| user | Reference to the application owner |
| company | Company name |
| position | Job position |
| location | Job location |
| jobType | Employment type |
| status | Recruitment status |
| appliedDate | Application submission date |
| jobLink | Job application URL |
| notes | Additional information |
| createdAt | Record creation timestamp |
| updatedAt | Last modification timestamp |

### Database Relationship

```mermaid
erDiagram
    USER ||--o{ APPLICATION : owns

    USER {
        ObjectId _id PK
        string name
        string email
        string password
    }

    APPLICATION {
        ObjectId _id PK
        ObjectId user FK
        string company
        string position
        string location
        string jobType
        string status
        date appliedDate
        string jobLink
        string notes
    }
```

A single user can own multiple job applications.
Each application belongs to one user.

## 9. Security and Input Validation

The application implements the following security measures:

- Password hashing using bcrypt.
- JWT-based authentication.
- Authentication middleware for protected API endpoints.
- Ownership checks for application retrieval, modification,
  and deletion.
- Email and password validation.
- Required-field and maximum-length validation.
- Validation of application status and job type.
- HTTP and HTTPS URL validation.
- MongoDB ObjectId validation.
- Allowlisted application fields for create and update operations.
- Environment variables for sensitive configuration.
- Git ignore rules to prevent environment files from being committed.

Sensitive credentials are not included in the repository.

## 10. Error Handling

The backend uses appropriate HTTP status codes to communicate
successful operations and errors.

| Status Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created successfully |
| 400 | Invalid input or request |
| 401 | Authentication required or invalid credentials |
| 404 | Resource or endpoint not found |
| 409 | Duplicate email registration |
| 500 | Internal server error |

The frontend displays error messages, loading states,
retry controls, and notifications to improve the user experience.

## 11. Testing and Code Quality

Manual testing was performed during development to verify
authentication, application management, and authorization.
For detailed test cases, verification results,
technical issues, and testing limitations, refer to:

[Testing Documentation](docs/TESTING.md)

### Verified Test Results

| Test | Result |
|---|---|
| API health check | Passed |
| MongoDB connection | Passed |
| User registration | Passed |
| User login | Passed |
| Invalid login credentials | Passed |
| Duplicate email detection | Passed |
| Protected frontend route | Passed |
| Create application | Passed |
| Retrieve applications | Passed |
| Update application | Passed |
| Delete application | Passed |
| API access without authentication | Passed |
| Cross-user application retrieval prevention | Passed |
| Cross-user application update prevention | Passed |
| Cross-user application deletion prevention | Passed |
| Mobile layout inspection | Passed |
| Frontend lint | Passed |
| Frontend production build | Passed |
| Frontend dependency audit | Passed |
| Backend dependency audit | Passed |

### Code Quality Results

| Check | Result |
|---|---|
| Frontend lint errors | 0 |
| Frontend lint warnings | 0 |
| Frontend dependency vulnerabilities | 0 reported |
| Backend dependency vulnerabilities | 0 reported |
| Production build | Successful |

### Running Code Quality Checks

Frontend:

```bash
cd client
npm run lint
npm run build
npm audit
```

Backend, from the project root:

```bash
cd server
npm audit
```

The dependency audit results reflect the installed dependency
versions at the time of testing.

## 12. CodeZero AI-Assisted Development

CodeZero was used as a development assistant for focused
implementation guidance, code review, and testing recommendations.

Four activities were performed during development:

| Activity | Purpose |
|---|---|
| MongoDB connection | Database connection and error-handling guidance |
| User model | Schema design and password-hashing guidance |
| Axios configuration | API client and JWT interceptor guidance |
| Testing checklist | Functional and security testing recommendations |

AI-generated suggestions were reviewed against the actual
application requirements before implementation.

Suggested code was adapted where necessary, and implemented
features were verified through local development and manual testing.

CodeZero was used as an assistance tool rather than a substitute
for understanding the application architecture and functionality.
For detailed AI activities, implementation decisions,
independent review, and verification results, refer to:

[CodeZero AI-Assisted Development Report](docs/AI-USAGE.md)

## 13. Application Screenshots

## 13. Application Screenshots

### 13.1 Login Page

![Login Page](docs/screenshots/01-login.png)

### 13.2 Registration Page

![Registration Page](docs/screenshots/02-register.png)

### 13.3 Dashboard

![Dashboard](docs/screenshots/03-dashboard.png)

### 13.4 Career Overview

![Career Overview](docs/screenshots/04-overview.png)

### 13.5 Application Management

![Application Management](docs/screenshots/05-applications.png)

### 13.6 Career Analytics

![Career Analytics](docs/screenshots/06-analytics.png)

## 14. Technical Challenges and Solutions

### Database Connectivity

MongoDB connectivity was configured using environment variables
and an asynchronous connection function with error handling.

### JWT Configuration

A missing JWT secret initially caused authentication failures.
The environment configuration was corrected, and registration
and login were subsequently verified.

### Data Isolation

Application queries were restricted using both the application
identifier and authenticated user's identifier.

Cross-user retrieval, update, and deletion requests were tested
and rejected.

### React Code Quality

React lint warnings related to render purity, authentication
context exports, and effect dependencies were addressed through:

- Lazy state initialization.
- Separating the authentication hook from its provider.
- Stable callback functions.
- Request cancellation using AbortController.
- Moving static date calculations outside component rendering.

The final frontend lint check reported zero warnings and zero errors.

### Dependency Security

The backend dependency audit identified two moderate
vulnerabilities in a development dependency.

Nodemon was replaced with Node.js built-in watch mode.
The subsequent dependency audit reported zero vulnerabilities.

## 15. Known Limitations

- JWTs are stored in localStorage, which can be exposed if an
  application has a cross-site scripting vulnerability.
- Token refresh and password recovery are not implemented.
- Search and filtering are performed on the frontend.
- Server-side pagination is not implemented.
- Testing is primarily manual rather than an automated test suite.
- The application is configured for local development.
- The production build reports a JavaScript bundle-size warning.
- Application information must be entered manually.

## 16. Future Enhancements

- Secure HttpOnly cookie-based authentication.
- Refresh token support.
- Password recovery and email verification.
- Interview reminders and notifications.
- Resume and cover letter management.
- Server-side search and pagination.
- CSV and PDF export.
- Automated unit and integration testing.
- Route-level code splitting and bundle optimization.
- Cloud deployment and continuous integration.

## 17. Developer

**Nusrath Begum**

B.Tech — Computer Science and Engineering
(Artificial Intelligence and Machine Learning)

Developed as part of the Frigga Cloud Software Developer
Intern assessment.

---

CareerTrack — Stay organized. Track progress. Build your career.