# PathAble – Community Accessibility Intelligence Platform

**Making Travel More Accessible Through Community Intelligence**

<p align="center">
  A MERN Stack-Based Community Accessibility Platform
</p>

---

## 1. Project Overview

PathAble is a MERN stack-based community accessibility platform designed to help wheelchair users and people with mobility challenges identify physical obstacles and find more accessible travel routes.

The platform connects community members and administrators to improve awareness of accessibility problems.

Users can report accessibility issues, explore obstacle locations on an interactive map, compare routes based on accessibility preferences, and save their favourite routes. Administrators can review community reports and manage their verification status.

## 2. Problem Statement

People with mobility challenges often face difficulties while travelling due to:

- Damaged or blocked footpaths.
- Inaccessible ramps.
- Road obstacles.
- Lack of reliable accessibility information.
- Difficulty identifying more accessible travel routes.

PathAble aims to address these challenges through community-based reporting, interactive mapping and accessibility-focused route comparison.

## 3. Project Objectives

- Provide a platform to report accessibility obstacles.
- Help users identify obstacles through an interactive map.
- Support route comparison using accessibility preferences.
- Allow administrators to verify and manage community reports.
- Encourage community participation in improving accessibility awareness.
- Make accessibility-related information easier to explore.

## 4. Key Features

### 4.1 User Authentication
- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected frontend routes.
- Role-based access for Users and Admins.

### 4.2 User Dashboard
- View community accessibility statistics.
- Create accessibility reports.
- Explore submitted community reports.
- Navigate to accessibility features.

### 4.3 Accessibility Reporting
- Report accessibility obstacles.
- Select obstacle category and severity.
- Add obstacle location.
- Track report status.

### 4.4 Admin Dashboard
- View total, pending, verified, rejected and resolved reports.
- Monitor high-severity reports.
- Manage community reports.
- Update report verification status.

### 4.5 Interactive Accessibility Map
- Display reported accessibility obstacles.
- View obstacle locations and details.
- Identify obstacles based on severity.
- Explore reported accessibility issues geographically.

### 4.6 Accessible Route Finder
- Enter starting and destination locations.
- Compare available routes.
- Select accessibility preferences:
  - Wheelchair-friendly
  - Avoid High Severity Obstacles
  - Minimum Obstacles
  - Shortest Distance
- View route distance and estimated duration.
- View nearby obstacle information.

### 4.7 Saved Routes
- Save favourite routes.
- View previously saved routes.
- Delete saved routes.

## 5. How PathAble Works

### User Workflow

1. Register or log in to the application.
2. Explore accessibility reports.
3. Submit a new obstacle report when an issue is identified.
4. View reported obstacles on the interactive map.
5. Enter a starting point and destination.
6. Select an accessibility preference.
7. Compare available routes.
8. Save a preferred route for future reference.

### Admin Workflow

1. Log in using an administrator account.
2. View accessibility report statistics.
3. Review submitted reports.
4. Verify, reject or resolve reports.
5. Monitor high-severity accessibility issues.

## 6. Route Recommendation Approach

PathAble compares available routes using accessibility-related information.

The route evaluation considers:

- Route distance and estimated travel duration.
- Nearby verified accessibility obstacles.
- Obstacle severity.
- The user's selected route preference.

The current obstacle analysis considers community reports within approximately 30 metres of the route.

### Severity-Based Scoring

| Severity | Score |
|---|---:|
| High | 3 |
| Medium | 2 |
| Low | 1 |

The selected accessibility preference influences route comparison and recommendation.

**Note:** Route recommendations depend on available community reports. They do not guarantee that a route is completely wheelchair-accessible or obstacle-free.

## 7. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Authentication | JWT, bcrypt |
| API Communication | Axios |
| Maps | Leaflet, OpenStreetMap |
| Development Tools | VS Code, Postman |
| Version Control | Git, GitHub |

## 8. Project Architecture

```text
PathAble/
│
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── App.jsx
│       └── api.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── .gitignore
└── README.md
```

### Application Data Flow

```text
       React Frontend
             |
             | Axios API Requests
             |
    Node.js + Express Backend
             |
      Routes and Middleware
             |
         Controllers
             |
        MongoDB Atlas
             |
        API Responses
             |
       React User Interface
```

## 9. User Roles and Responsibilities

PathAble supports two types of users.

### Regular User
- Create an account and log in.
- Submit accessibility obstacle reports.
- Explore community-submitted reports.
- View obstacle locations on the map.
- Compare routes using accessibility preferences.
- Save and manage favourite routes.

### Administrator
- Access the administrator dashboard.
- Monitor community report statistics.
- Review submitted accessibility reports.
- Verify reported obstacles.
- Reject invalid reports.
- Mark resolved accessibility issues.

## 10. Database Management

PathAble uses MongoDB Atlas to store application data.

The application manages the following main data collections:

### Users
Stores user account information:
- Name
- Email
- Hashed password
- User role

### Reports
Stores accessibility obstacle information:
- Report title
- Description
- Obstacle category
- Severity
- Location
- Report status
- Reported user
- Creation date

### Saved Routes
Stores routes saved by authenticated users:
- Starting location
- Destination
- Selected accessibility preference
- Route distance
- Estimated duration
- Obstacle information

## 11. API Integration

The frontend communicates with the backend using REST APIs through Axios.

| Module | HTTP Method | Endpoint |
|---|---|---|
| User Registration | POST | `/api/auth/register` |
| User Login | POST | `/api/auth/login` |
| Create Report | POST | `/api/reports` |
| View Reports | GET | `/api/reports` |
| Update Report Status | PUT | `/api/reports/:id` |
| Saved Routes | POST / GET / DELETE | `/api/saved-routes` |

The backend uses Express routes, controllers and authentication middleware to process requests and communicate with MongoDB.

## 12. Security and Access Control

PathAble includes basic application security features:

- Password hashing using bcrypt.
- JWT-based user authentication.
- Protected frontend routes.
- Backend authentication middleware.
- Role-based administrator authorization.
- Unauthorized API response handling.

## 13. Error Handling and Validation

PathAble includes basic validation and error-handling mechanisms:

- Checks required user registration details.
- Validates email and password information.
- Checks for existing user accounts during registration.
- Handles incorrect login credentials.
- Uses authentication middleware for protected APIs.
- Handles unauthorized API responses.
- Displays error messages when report fetching fails.
- Handles server startup and database connection errors.

## 14. Real-World Use Cases

### Scenario 1: Reporting a Damaged Footpath

A wheelchair user identifies a damaged footpath and submits a report with its location and severity. Other users can explore the reported issue.

### Scenario 2: Identifying Accessibility Obstacles

A user opens the accessibility map to explore reported obstacles around a particular area.

### Scenario 3: Comparing Travel Routes

A user enters a starting point and destination, selects an accessibility preference, and compares available routes based on reported obstacles.

### Scenario 4: Managing Community Reports

An administrator reviews submitted reports and updates their verification status.

## 15. Benefits of PathAble

- Encourages community participation in accessibility improvement.
- Helps users become aware of reported physical obstacles.
- Provides map-based accessibility information.
- Supports accessibility-focused route comparison.
- Helps administrators manage community reports.
- Demonstrates the practical use of MERN stack technologies.

## 16. Installation and Setup

### Prerequisites

- Node.js
- MongoDB Atlas account
- Git
- VS Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/Sainavikannan/PathAble.git
cd PathAble
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Step 3: Start Backend

```bash
npm start
```

### Step 4: Install Frontend Dependencies

Open another terminal:

```bash
cd PathAble/client
npm install
```

### Step 5: Start Frontend

```bash
npm run dev
```

Open the application:

`http://localhost:5173`

## 17. Testing and Verification

The following workflows were manually tested:

- User registration and login.
- Admin login and dashboard access.
- Protected user and admin routes.
- Unauthorized access redirection.
- Community report listing.
- Admin report status updates.
- Admin report status filters.
- Interactive obstacle map.
- Accessible route comparison.
- Accessibility preference selection.
- Saving and deleting routes.
- Frontend production build.

## 18. Screenshots

### User Dashboard

![User Dashboard](screenshots/user-dashboard.png.png)

### Accessibility Map

![Accessibility Map](screenshots/accessibility-map.png.png)

### Accessible Routes

![Accessible Routes](screenshots/accessible-routes.png.png)

### Admin Dashboard

![Admin Dashboard](screenshots/admin-dashboard.png.png)

### Manage Reports

![Manage Reports](screenshots/manage-reports.png.png)

## 19. AI Development Experience – CodeZero

CodeZero AI IDE was used as a development assistant during the project.

Development activities included:

1. **Project Review:** Used AI assistance to inspect the existing MERN application structure and identify implementation issues.
2. **Authentication Review:** Reviewed frontend authentication and authorization behavior.
3. **Route Protection:** Used CodeZero to implement ProtectedRoute and AdminRoute components.
4. **API Authentication Handling:** Implemented centralized handling of unauthorized API responses.
5. **Build Verification:** Used the frontend production build to verify that the updated application compiled successfully.

All generated changes were reviewed through application testing and build verification.

## 20. Future Enhancements

- Obstacle image upload.
- Search and filter community reports.
- Improved route accessibility analysis.
- Saved route map restoration.
- Automated testing.
- Live application deployment.
- Advanced accessibility analytics.
- Notifications about nearby accessibility issues.
- Mobile-friendly application support.

## 21. Project Scope

The current version focuses on community-based accessibility reporting, obstacle visualization, route comparison and administrator verification.

The platform is designed as a prototype that demonstrates how technology can support accessibility awareness.

It does not replace professional accessibility audits or guarantee obstacle-free routes.

## 22. Learning Outcomes

Developing PathAble provided practical experience in:

- Building a full-stack application using the MERN stack.
- Creating REST APIs using Node.js and Express.js.
- Managing application data using MongoDB.
- Implementing JWT authentication and role-based authorization.
- Developing reusable React components.
- Integrating interactive maps using Leaflet.
- Connecting frontend and backend applications.
- Testing APIs using Postman.
- Managing source code using Git and GitHub.
- Using CodeZero AI IDE as a development assistant.

## 23. Future Vision

PathAble can be extended into a larger community accessibility platform.

Potential improvements include:

- Real-time accessibility updates.
- Obstacle image upload and visual evidence.
- Advanced accessibility analytics.
- Improved route recommendations using additional accessibility data.
- Mobile application support.
- Notifications about nearby accessibility issues.
- Integration with additional mapping and navigation services.

## 24. Repository

**GitHub:** https://github.com/Sainavikannan/PathAble

---

## 25. Conclusion

PathAble demonstrates how community participation and web technologies can support better accessibility awareness.

By combining obstacle reporting, interactive mapping, route comparison and administrator verification, the platform aims to make travel information more accessible for people with mobility challenges.

**PathAble – Making Travel More Accessible Through Community Intelligence.**

