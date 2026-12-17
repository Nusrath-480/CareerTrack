# CodeZero AI-Assisted Development Report

## Project Information

- Project: CareerTrack
- Developer: Nusrath Begum
- Assessment: Frigga Cloud Software Developer Intern
- Development Environment: Visual Studio Code
- AI Tool: CodeZero VS Code Extension
- Extension Version: 2.3.4
- AI Provider: OpenRouter

## 1. Overview

CodeZero was used during the development of CareerTrack
to obtain implementation guidance, review technical approaches,
and identify important testing scenarios.

The objective was to use AI assistance responsibly while
maintaining an understanding of the application architecture,
implementation decisions, and functionality.

AI suggestions were reviewed and adapted to the actual
project requirements rather than accepted automatically.

## 2. Activity 1 — MongoDB Database Connection

### Objective

Implement a reusable MongoDB connection module for the
Express backend.

### Prompt Summary

Requested guidance for implementing a MongoDB connection
using Mongoose, ES modules, asynchronous programming,
environment variables, and error handling.

### CodeZero Assistance

CodeZero provided guidance on:

- Establishing a connection using mongoose.connect().
- Using async/await for asynchronous database operations.
- Reading the connection string from environment variables.
- Handling database connection failures.
- Exporting a reusable database connection function.

### Independent Review and Implementation

The final implementation was adapted to include:

- Verification that MONGO_URI is configured.
- Database connection success logging.
- Limited error logging to reduce accidental exposure
  of sensitive connection information.
- Controlled process termination when the database
  connection fails.
- Starting the Express server only after establishing
  the database connection.

### Files Involved

- server/config/db.js
- server/server.js
- server/.env.example

### Verification

The backend server was started locally and successfully
connected to MongoDB Atlas.

The API health endpoint was accessed to confirm that
the backend was running.

### Outcome

A reusable database connection module with environment-based
configuration and connection failure handling was implemented.

## 3. Activity 2 — User Model and Password Security

### Objective

Design a Mongoose user model supporting secure user
registration and authentication.

### Prompt Summary

Requested a Mongoose user schema containing name, email,
password, timestamps, password hashing, and a password
comparison method.

### CodeZero Assistance

CodeZero suggested:

- Defining required user fields.
- Enforcing unique email addresses.
- Normalizing email addresses.
- Hashing passwords using bcrypt.
- Implementing a pre-save middleware hook.
- Creating a password comparison method.

### Independent Review and Implementation

The suggested pre-save middleware used an asynchronous
function with a next callback.

The implementation was revised to use an async-only
middleware function for compatibility with the selected
Mongoose implementation.

Additional decisions included:

- Trimming user names.
- Normalizing email addresses.
- Excluding passwords from query results by default.
- Hashing passwords only when the password field changes.
- Applying minimum password-length validation.
- Handling duplicate email registration.
- Validating bcrypt's supported password byte length.

### Files Involved

- server/models/User.js
- server/controllers/authController.js
- server/validators/authValidator.js

### Verification

The following authentication workflows were tested:

- Successful user registration.
- Successful user login.
- Incorrect password rejection.
- Duplicate email registration rejection.

An initial authentication failure caused by a missing
JWT secret was identified and resolved.

### Outcome

The application supports user registration and authentication
with hashed passwords and JWT-based access control.

## 4. Activity 3 — Axios API Client and JWT Integration

### Objective

Create a reusable frontend API client for communication
between the React application and Express backend.

### Prompt Summary

Requested an Axios configuration using a Vite environment
variable, JSON request headers, and a request interceptor
that attaches a JWT from localStorage.

### CodeZero Assistance

CodeZero suggested:

- Configuring the API base URL.
- Setting JSON request headers.
- Reading the authentication token from localStorage.
- Adding the Authorization header.
- Exporting the configured Axios client.

### Independent Review and Implementation

The original suggestion used global Axios configuration
and a global request interceptor.

The implementation was revised to use a dedicated
Axios instance created with axios.create().

This avoids unnecessarily modifying global Axios behavior
and keeps CareerTrack API configuration centralized.

An explicit interceptor rejection handler was also included.

### Files Involved

- client/src/services/api.js
- client/src/context/AuthContext.jsx
- client/.env.example

### Verification

The frontend successfully communicated with the backend
during user registration, login, and application retrieval.

Protected application endpoints were also tested without
an authentication token and correctly rejected the request.

### Outcome

A reusable API client was implemented with centralized
configuration and automatic JWT attachment.

## 5. Activity 4 — Manual Testing Checklist

### Objective

Identify important functional, security, validation,
and persistence testing scenarios for CareerTrack.

### Prompt

I am developing CareerTrack, a MERN stack job application
tracking platform with JWT authentication, CRUD operations,
search, filters and analytics.

Suggest a concise manual testing checklist covering:

1. Authentication and authorization
2. Input validation
3. CRUD operations
4. Cross-user data isolation
5. Search and filtering
6. API error handling
7. Data persistence

Provide expected results and important edge cases.

Do not scan my repository, read files, execute commands
or modify any files. Only respond in chat.

### CodeZero Assistance

CodeZero generated a manual testing checklist covering:

- Valid and invalid authentication requests.
- Missing and invalid authentication tokens.
- Required-field validation.
- CRUD operations.
- Unauthorized access to another user's records.
- Search and filtering.
- API error responses.
- Data persistence.
- Important edge cases.

### Independent Review

Some generated recommendations did not match the
actual CareerTrack implementation.

The following differences were identified:

| AI Suggestion | CareerTrack Implementation |
|---|---|
| Login using name, email and password | Login uses email and password |
| Token named access_token | API returns token |
| CRUD endpoints under /api/users | CRUD endpoints under /api/applications |
| Incorrect credentials return 400 or 422 | Valid-format incorrect credentials return 401 |
| User records containing passwordHash | Password information is excluded from API responses |
| Administrative role-based access control | Authentication and resource ownership checks |
| Token refresh functionality | Not implemented |
| Backend pagination and search | Frontend search and filtering |

The checklist was adapted to match the implemented
features and API behavior.

### Verification

Previously executed tests confirmed:

- Successful authentication.
- Unauthorized request rejection.
- Application creation.
- Application retrieval.
- Application modification.
- Application deletion.
- Prevention of cross-user record retrieval.
- Prevention of cross-user record modification.
- Prevention of cross-user record deletion.

Cross-user requests returned a resource-not-found response,
preventing disclosure of another user's application records.

Additional suggested edge cases are treated as testing
recommendations unless explicitly verified.

### Outcome

The AI-generated checklist provided a useful starting
point for structured testing.

Independent review was necessary to remove assumptions
about features and endpoints that were not implemented.

## 6. Summary of AI Contributions

| Activity | AI Contribution | Final Implementation Decision |
|---|---|---|
| MongoDB connection | Connection guidance | Environment validation and controlled error handling |
| User model | Schema and hashing guidance | Revised asynchronous middleware and password validation |
| Axios client | API configuration guidance | Dedicated Axios instance |
| Testing checklist | Testing recommendations | Adapted checklist to actual application behavior |

## 7. Responsible AI Usage

The following practices were followed during AI-assisted
development:

- Reviewing AI-generated suggestions before implementation.
- Adapting suggestions to the project requirements.
- Avoiding unnecessary repository scanning.
- Keeping implementation decisions aligned with the
  actual application architecture.
- Verifying important workflows through manual testing.
- Documenting differences between AI recommendations
  and implemented functionality.
- Avoiding unsupported claims about untested features.

CodeZero was used for focused development assistance.
Additional implementation and debugging guidance was
obtained through ChatGPT.

## 8. Final Technical Verification

| Check | Result |
|---|---|
| Frontend lint errors | 0 |
| Frontend lint warnings | 0 |
| Frontend production build | Successful |
| Frontend dependency audit | 0 reported vulnerabilities |
| Backend dependency audit | 0 reported vulnerabilities |

The production build reported a bundle-size optimization
warning, which is documented as a future improvement.

## 9. Evidence

## 9. CodeZero Evidence

### Activity 1: MongoDB Connection

The original CodeZero conversation screenshot is unavailable.
The successful health API response provides supporting
evidence of backend verification.

![Health API Verification](code0-evidence/02-health-api-success.png)

### Activity 2: User Model and Password Hashing

![User Model Prompt](code0-evidence/03-user-model-prompt.png)

![Generated User Model](code0-evidence/03-user-model-code.png)

![CodeZero Explanation](code0-evidence/03-user-model-codezero.png)

![Authentication Testing](code0-evidence/04-authentication-testing.png)

### Activity 3: Frontend API Configuration

![Axios Configuration Prompt](code0-evidence/05-frontend-api-prompt.png)

![Axios Configuration Response](code0-evidence/05-frontend-api-codezero.png)

### Activity 4: Manual Testing Checklist

![CodeZero Testing Guidance](code0-evidence/06-testing-review.png)

## 10. Conclusion

CodeZero contributed to implementation guidance and
testing recommendations during CareerTrack development.

The generated suggestions required independent review,
technical corrections, and adaptation to the actual
project requirements.

The final application combines AI-assisted guidance,
manual implementation, debugging, and functional
verification.