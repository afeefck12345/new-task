# Users Management & Reporting System

A full-stack MERN application providing complete CRUD functionality for user records along with a reporting dashboard showing user statistics.

## Features

- Create User
- View Users
- View User Details
- Update User
- Delete User
- User Validation
- Password Hashing
- User Reports
- Active/Inactive Statistics
- Gender Statistics
- City Statistics

## Tech Stack

**Frontend:**
- React
- Vite
- Bootstrap
- Axios
- React Router

**Backend:**
- Node.js
- Express
- MongoDB
- Mongoose
- bcryptjs

## Project Structure

```text
users-management/
├── client/      # React frontend
├── server/      # Express backend
└── README.md
```

## Installation

### Prerequisites

- Node.js installed
- A running MongoDB instance (local or Atlas)

### Backend

```bash
cd server
npm install
cp .env.example .env   # then edit MONGODB_URI as needed
npm run dev
```

Server runs on `http://localhost:5000`.

### Frontend

```bash
cd client
npm install
npm run dev
```

Client runs on `http://localhost:5173`.

## Environment Variables (server/.env)

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

## API Endpoints

| Method | Endpoint             | Description         |
|--------|----------------------|----------------------|
| POST   | /api/users           | Create a new user   |
| GET    | /api/users           | Get all users        |
| GET    | /api/users/:id        | Get a single user     |
| PUT    | /api/users/:id        | Update a user          |
| DELETE | /api/users/:id        | Delete a user          |
| GET    | /api/reports/users    | Get user statistics    |

### Sample response — GET /api/users

```json
{
  "success": true,
  "message": "Users fetched successfully",
  "data": [
    {
      "_id": "...",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "phoneNumber": "9876543210",
      "dateOfBirth": "2000-01-01T00:00:00.000Z",
      "gender": "Male",
      "address": "Main Street",
      "city": "Kochi",
      "country": "India",
      "status": "Active",
      "createdDate": "...",
      "updatedDate": "..."
    }
  ]
}
```

### Sample response — GET /api/reports/users

```json
{
  "success": true,
  "data": {
    "totalUsers": 25,
    "activeUsers": 20,
    "inactiveUsers": 5,
    "genderStats": { "Male": 15, "Female": 8, "Other": 2 },
    "cityStats": [
      { "city": "Kochi", "count": 10 },
      { "city": "Calicut", "count": 7 }
    ]
  }
}
```

## Validation & Security

- All fields are required and validated on the backend.
- Email must be a valid format and unique.
- Password must be at least 6 characters and is hashed with bcrypt before being stored.
- Passwords are never returned in API responses.
- Invalid MongoDB IDs and database errors are handled with appropriate HTTP status codes (400, 404, 500).
