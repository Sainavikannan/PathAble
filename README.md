# PathAble – Community Accessibility Intelligence Platform

PathAble is a MERN stack-based community accessibility platform designed to help wheelchair users and people with mobility challenges identify obstacles and find more accessible travel routes.

Users can report accessibility issues, explore obstacle locations on an interactive map, compare routes based on accessibility preferences, and save their favourite routes. Administrators can review reports and manage their verification status.

## Features

### 1. User Authentication
- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected routes.
- Role-based access for Users and Admins.

### 2. User Dashboard
- View community accessibility statistics.
- Create accessibility reports.
- View submitted community reports.

### 3. Accessibility Reporting
- Report accessibility obstacles.
- Select obstacle category and severity.
- Add obstacle location.
- Track report status.

### 4. Admin Dashboard
- View total, pending, verified, rejected and resolved reports.
- Monitor high-severity reports.
- Manage community reports.
- Update report verification status.

### 5. Interactive Accessibility Map
- Display accessibility obstacles on a map.
- View obstacle locations and details.
- Identify obstacles based on severity.

### 6. Accessible Route Finder
- Enter starting and destination locations.
- Compare available routes.
- Choose accessibility preferences:
  - Wheelchair-friendly
  - Avoid High Severity Obstacles
  - Minimum Obstacles
  - Shortest Distance
- View route distance, estimated duration and obstacle information.

### 7. Saved Routes
- Save favourite accessible routes.
- View saved routes.
- Delete saved routes.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Authentication | JWT, bcrypt |
| API Communication | Axios |
| Maps | Leaflet, OpenStreetMap |
| Development Tools | VS Code, Postman, Git, GitHub |

## Project Architecture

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

## Installation and Setup

### Prerequisites
- Node.js
- MongoDB Atlas account
- Git
- VS Code

### 1. Clone the Repository

```bash
git clone https://github.com/Sainavikannan/PathAble.git
cd PathAble
```

### 2. Install Backend Dependencies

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

### 3. Start Backend

```bash
npm start
```

### 4. Install Frontend Dependencies

Open another terminal:

```bash
cd PathAble/client
npm install
```

### 5. Start Frontend

```bash
npm run dev
```

Open the application at:

http://localhost:5173

## Testing

The following workflows were manually tested:

- User registration and login.
- Admin login and dashboard access.
- Protected user and admin routes.
- Unauthorized access redirection.
- Community report listing.
- Admin report status updates.
- Report status filters.
- Interactive obstacle map.
- Accessible route comparison.
- Accessibility preference selection.
- Saving and deleting routes.

## Screenshots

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

## AI Development Experience – CodeZero

CodeZero AI IDE was used as a development assistant during the project.

Development activities included:

1. **Project Review:** Used AI assistance to inspect the existing MERN application structure and identify implementation issues.
2. **Authentication Review:** Reviewed frontend authentication and authorization behavior.
3. **Route Protection:** Used CodeZero to implement ProtectedRoute and AdminRoute components.
4. **API Authentication Handling:** Implemented centralized handling of unauthorized API responses.
5. **Build Verification:** Used the frontend production build to verify that the updated application compiled successfully.

All generated changes were reviewed through application testing and build verification.

## Known Limitations

- Obstacle image upload is not implemented yet.
- Saved routes do not currently restore the complete route geometry.
- Automated test coverage is not yet implemented.
- Route recommendations depend on available community reports and cannot guarantee complete accessibility.

## Future Enhancements

- Obstacle image upload.
- Improved route accessibility analysis.
- Saved route map restoration.
- Automated testing.
- Deployment with a live database and hosted frontend/backend.

## Repository

GitHub: https://github.com/Sainavikannan/PathAble

---

**PathAble – Making Travel More Accessible Through Community Intelligence.**
