# Student Management System

A full-stack Student Management System built with **React, Node.js, Express, and MongoDB**. The application provides secure authentication, role-based access control, student record management, and administrative tools through a modern, responsive interface.

## Overview

The Student Management System is designed to simplify student administration and profile management.

It provides two user roles:

- **Admin:** Manages student records, views dashboard statistics, and performs administrative operations.
- **Student:** Registers, logs in, and accesses their personal student profile.

The system uses JWT authentication and protected API routes to ensure that users can only access features permitted by their roles.

## Features

### Authentication and Security
- Student registration and login.
- Password hashing using bcrypt.
- JSON Web Token (JWT) authentication.
- Protected routes and persistent authentication.
- Role-based access control.
- Secure Admin account creation.
- Super Admin privileges for managing other Admin accounts.
- Request rate limiting.
- HTTP security headers using Helmet.
- Input validation and centralized error handling.

### Admin Dashboard
- View total student statistics.
- View student statistics by course and level.
- Access student management features.

### Student Management
- Create student records.
- View student information.
- Update student records.
- Delete student records.
- Search and manage student information.

### Admin Management
- Create additional Admin accounts.
- Update Admin account information.
- Delete eligible Admin accounts.
- Restrict Admin account management to the Super Admin.

### Student Portal
- Student registration and login.
- View personal profile information.
- Update personal profile settings.
- Access protected student features.

### User Interface
- Modern dark-themed interface.
- Light and dark theme support.
- Responsive dashboard layout.
- Sidebar navigation.
- Interactive forms and tables.

## Technology Stack

### Frontend
- React
- Vite
- Tailwind CSS
- React Router
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Express Validator
- Helmet
- Express Rate Limit
- CORS
- dotenv

## Project Structure

```text
Student-Management-System/
│
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── context/
│       ├── layouts/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       ├── App.css
│       └── index.css
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── utils/
│   ├── validators/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure you have the following installed or configured:

- Node.js
- npm
- MongoDB Atlas account or a MongoDB database
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/REDSTAR268/Student-Management-System.git
```

Navigate into the project directory:

```bash
cd Student-Management-System
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Backend Environment Variables

Create a `.env` file inside the `server` directory.

Add the following variables:

```env
PORT=5000
NODE_ENV=development

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d

ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
ADMIN_NAME=System Administrator

CLIENT_URL=http://localhost:5173
```

Replace the placeholder values with your own configuration.

**Important:** Never upload your `.env` file, database credentials, or JWT secret to GitHub.

### 4. Create the Initial Admin Account

From the `server` directory, run:

```bash
npm run seed:admin
```

This executes the Admin seed script to configure the initial Super Admin account.

### 5. Start the Backend

```bash
npm run dev
```

The backend will run on:

```text
http://localhost:5000
```

### 6. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### 7. Configure Frontend Environment Variables

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### 8. Start the Frontend

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

## API Endpoints

The backend provides the following API endpoints.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a Student |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Get authenticated user information |

### Student Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students/profile/me` | Get personal student profile |
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get a student by ID |
| POST | `/api/students` | Create a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

### Administration

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/dashboard` | Get dashboard statistics |
| GET | `/api/admin/accounts` | Get Admin accounts |
| POST | `/api/admin/accounts` | Create an Admin |
| PUT | `/api/admin/accounts/:id` | Update an Admin |
| DELETE | `/api/admin/accounts/:id` | Delete an Admin |

**Note:** Protected endpoints require a valid JWT. Administrative endpoints also enforce the appropriate role permissions.

## Authentication and Authorization

The application uses JWT-based authentication.

After a successful login, the frontend stores the authentication token and includes it in API requests using the Authorization header.

Example:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

Access is controlled according to user roles:

- **Student:** Can access their own profile.
- **Admin:** Can manage student records and view dashboard statistics.
- **Super Admin:** Has additional permissions to manage Admin accounts.

Public registration is restricted to the Student role.

## Deployment

The application is designed for separate frontend and backend deployment.

| Component | Hosting Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

Production environment variables must be configured through the hosting platforms.

For production, configure `CLIENT_URL` with the deployed frontend origin and `VITE_API_URL` with the deployed backend API URL.

## Security

The application includes:

- Password hashing.
- JWT authentication.
- Role-based authorization.
- Protected API routes.
- Request rate limiting.
- Security-related HTTP headers.
- CORS configuration.
- Request validation.
- Centralized error handling.
- Environment-based secret management.

## License

This project is developed as a Full-Stack Development Assignment.

---

**Built with React, Node.js, Express, and MongoDB.**
