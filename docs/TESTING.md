# CareerTrack — Testing Documentation

## 1. Testing Overview

The objective of testing is to verify that CareerTrack
functions correctly, handles invalid requests appropriately,
and prevents unauthorized access to user-specific data.

Testing was conducted manually using browser interactions,
PowerShell API requests, and development tools.

## 2. Testing Environment

| Component | Environment |
|---|---|
| Operating System | Windows |
| Development Environment | Visual Studio Code |
| Runtime | Node.js v25.1.0 |
| Frontend | React and Vite |
| Backend | Express.js |
| Database | MongoDB Atlas |
| API Testing | PowerShell Invoke-RestMethod |
| UI Testing | Web Browser |
| Code Quality | Oxlint |
| Dependency Security | npm audit |

## 3. Authentication Testing

| Test ID | Test Scenario | Expected Result | Result |
|---|---|---|---|
| AUTH-01 | Register with valid details | Account created successfully | Passed |
| AUTH-02 | Register with an existing email | Duplicate registration rejected | Passed |
| AUTH-03 | Login with valid credentials | Authentication successful | Passed |
| AUTH-04 | Login with incorrect password | Authentication rejected | Passed |
| AUTH-05 | Logout from dashboard | Session cleared and redirected to login | Passed |
| AUTH-06 | Access dashboard without login | Redirected to login page | Passed |
| AUTH-07 | Access protected API without token | Authentication required response | Passed |

## 4. Application Management Testing

| Test ID | Test Scenario | Expected Result | Result |
|---|---|---|---|
| CRUD-01 | Create a job application | Application saved successfully | Passed |
| CRUD-02 | Retrieve application list | User applications returned | Passed |
| CRUD-03 | Update application status | Updated status saved | Passed |
| CRUD-04 | Delete an application | Application removed | Passed |
| CRUD-05 | Add multiple applications | Applications displayed in dashboard | Passed |

## 5. Authorization and Data Isolation Testing

Two separate test accounts were used to verify
resource ownership and prevent unauthorized access.

An application was created using the first account.
The second account attempted to retrieve, update,
and delete that application.

| Test ID | Test Scenario | Expected Result | Result |
|---|---|---|---|
| SEC-01 | Retrieve another user's application | Request rejected | Passed |
| SEC-02 | Update another user's application | Request rejected | Passed |
| SEC-03 | Delete another user's application | Request rejected | Passed |
| SEC-04 | Verify original application after unauthorized requests | Original record remains unchanged | Passed |
| SEC-05 | Verify environment files are ignored by Git | Sensitive configuration excluded | Passed |

Unauthorized cross-user requests returned an
Application not found response.

The application controller checks both the application
identifier and authenticated user identifier before
performing protected operations.

## 6. Input Validation

The following validation rules are implemented
in the frontend and backend.

| Field | Validation Rule |
|---|---|
| Name | Required, maximum 100 characters |
| Email | Valid email format |
| Password | Minimum 8 characters and maximum 72 bytes during registration |
| Company | Required, maximum 100 characters |
| Position | Required, maximum 100 characters |
| Location | Maximum 100 characters |
| Job type | Must match supported employment types |
| Status | Must match supported application statuses |
| Applied date | Valid ISO date |
| Job link | Valid HTTP or HTTPS URL when provided |
| Notes | Maximum 2000 characters |
| Application ID | Valid MongoDB ObjectId |

Validation rules were implemented in the application.
Individual negative test cases that have not been
explicitly executed are listed as pending verification.

## 7. Frontend and Dashboard Testing

| Test ID | Test Scenario | Expected Result | Result |
|---|---|---|---|
| UI-01 | Open login page | Login form displayed correctly | Passed |
| UI-02 | Open registration page | Registration form displayed correctly | Passed |
| UI-03 | Open dashboard after authentication | Dashboard displayed successfully | Passed |
| UI-04 | Navigate between dashboard sections | Selected section displayed | Passed |
| UI-05 | Display application statistics | Statistics reflect application data | Passed |
| UI-06 | Display application status chart | Chart reflects application statuses | Passed |
| UI-07 | Inspect mobile layout | Responsive interface displayed | Passed |

## 8. Error Handling

| Scenario | Expected HTTP Status |
|---|---|
| Invalid request data | 400 |
| Missing or invalid authentication token | 401 |
| Incorrect login credentials | 401 |
| Application not found | 404 |
| Unauthorized cross-user resource access | 404 |
| Duplicate email registration | 409 |
| Unexpected server failure | 500 |

The frontend provides error messages, retry controls,
loading indicators, and toast notifications.

The table describes the implemented API behavior.
Not every error condition was independently simulated.

## 9. Code Quality and Build Verification

### Frontend Lint

Command:

```bash
npm run lint
```

Final result:

```text
Found 0 warnings and 0 errors.
```

### Frontend Production Build

Command:

```bash
npm run build
```

Final result:

```text
Build completed successfully in 1.83 seconds.
```

Build output:

| Asset | Size |
|---|---|
| HTML | 0.69 KB |
| CSS | 16.74 KB |
| JavaScript | 723.92 KB |
| JavaScript gzip size | 221.12 KB |

A bundle-size warning was reported because the main
JavaScript bundle exceeded 500 KB.

The build completed successfully. Code splitting
is identified as a future performance improvement.

### Frontend Dependency Audit

Command:

```bash
npm audit
```

Result:

```text
found 0 vulnerabilities
```

### Backend Dependency Audit

The initial audit identified two moderate vulnerabilities
associated with a development dependency.

Nodemon was removed and replaced with Node.js built-in
watch mode.

Final result:

```text
found 0 vulnerabilities
```

Audit results reflect dependency versions at the
time of testing and do not guarantee complete
application security.

## 10. Technical Issues Identified and Resolved

### Issue 1: Missing JWT Secret

Problem:
Authentication failed because the JWT secret was
not configured correctly.

Resolution:
Corrected the environment configuration.

Verification:
Registration and login were successfully tested.

### Issue 2: Backend Dependency Vulnerabilities

Problem:
Two moderate vulnerabilities were reported in
a dependency used by Nodemon.

Resolution:
Removed Nodemon and configured Node.js watch mode.

Verification:
The subsequent backend audit reported zero vulnerabilities.

### Issue 3: React Lint Warnings

Problem:
Six warnings were reported relating to render purity,
Fast Refresh exports, and React effect dependencies.

Resolution:
- Implemented lazy state initialization.
- Separated the authentication hook from its provider.
- Used stable callback functions.
- Added request cancellation.
- Corrected effect dependencies.
- Moved static date calculations outside rendering.

Verification:
The final lint check reported zero warnings and zero errors.

## 11. Pending Verification and Additional Test Cases

| Test ID | Scenario | Expected Result |
|---|---|---|
| VAL-01 | Submit application without company name | Validation error |
| VAL-02 | Submit unsupported application status | Validation error |
| VAL-03 | Submit invalid job link | Validation error |
| VAL-04 | Register with an invalid email | Validation error |
| VAL-05 | Register with a short password | Validation error |
| SEC-06 | Access protected API with invalid JWT | Request rejected |
| SEC-07 | Access protected API with expired JWT | Request rejected |
| SEC-08 | Retrieve application list using a different account | Only that account's records returned |
| SEARCH-01 | Search by company name | Matching applications displayed |
| SEARCH-02 | Filter by application status | Matching statuses displayed |
| SEARCH-03 | Filter by employment type | Matching job types displayed |
| SEARCH-04 | Combine search and filters | Matching records displayed |
| SEARCH-05 | Search for nonexistent application | Empty state displayed |
| DATA-01 | Refresh browser after creating an application | Saved application remains available |
| DATA-02 | Restart backend and retrieve applications | Stored records remain available |
| UI-08 | Cancel application deletion | Application remains unchanged |
| ERR-01 | Stop backend while using dashboard | Error message and retry option displayed |

These scenarios are not marked as passed until
their results have been explicitly verified.

## 12. Testing Limitations

- Testing was primarily manual.
- Automated unit and integration tests are not implemented.
- Load and stress testing were not performed.
- Comprehensive penetration testing was not performed.
- Cross-browser compatibility testing is limited.
- Production deployment testing has not been performed.

## 13. Conclusion

The completed tests demonstrate that CareerTrack
supports its core authentication, application management,
dashboard, and resource ownership workflows.

The frontend production build completed successfully,
the final lint check reported zero warnings and errors,
and both dependency audits reported zero vulnerabilities.

Additional edge-case testing and automated testing
are recommended for future development.