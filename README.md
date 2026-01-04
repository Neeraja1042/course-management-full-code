# Course Management Application

A full-stack web application built with the MERN stack (MongoDB replaced with SQLite) for managing courses. This application includes user authentication and complete CRUD operations for courses.

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Joi** - Input validation

### Frontend
- **React** - UI library
- **React Router** - Routing
- **Axios** - HTTP client

## Features

- ✅ User Registration with validation
- ✅ User Login with JWT authentication
- ✅ Course CRUD Operations:
  - Create new courses
  - View all courses
  - View single course details
  - Update existing courses
  - Delete courses
- ✅ Protected routes (authentication required)
- ✅ Input validation on both frontend and backend
- ✅ Clean and modern UI

## Project Structure

```
course-management-app/
├── backend/
│   ├── config/
│   │   └── database.js          # SQLite database configuration
│   ├── middleware/
│   │   └── auth.js              # JWT authentication middleware
│   ├── models/
│   │   ├── user.js              # User model
│   │   └── course.js            # Course model
│   ├── routes/
│   │   ├── auth/
│   │   │   ├── register.js      # Registration endpoint
│   │   │   └── login.js         # Login endpoint
│   │   └── courses/
│   │       └── courses.js       # Course CRUD endpoints
│   ├── utils/
│   │   └── validation.js        # Joi validation schemas
│   ├── server.js                # Express server entry point
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   │   ├── Register.js
│   │   │   │   └── Login.js
│   │   │   ├── courses/
│   │   │   │   ├── CourseList.js
│   │   │   │   └── CourseForm.js
│   │   │   └── layout/
│   │   │       └── Navbar.js
│   │   ├── context/
│   │   │   └── AuthContext.js    # Authentication context
│   │   ├── services/
│   │   │   └── api.js            # API service layer
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Courses Table
```sql
CREATE TABLE courses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_name TEXT NOT NULL,
  description TEXT NOT NULL,
  instructor TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:
```env
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

5. Start the backend server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional, defaults to localhost:5000):
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication

#### Register User
- **POST** `/api/auth/register`
- **Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Login
- **POST** `/api/auth/login`
- **Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
}
```

### Courses (All require authentication)

#### Get All Courses
- **GET** `/api/courses`
- **Headers:** `Authorization: Bearer <token>`
- **Response:**
```json
{
  "success": true,
  "message": "Courses retrieved successfully",
  "data": [
    {
      "id": 1,
      "course_name": "Introduction to React",
      "description": "Learn the basics of React",
      "instructor": "John Doe",
      "created_at": "2024-01-01 10:00:00",
      "updated_at": "2024-01-01 10:00:00"
    }
  ]
}
```

#### Get Single Course
- **GET** `/api/courses/:id`
- **Headers:** `Authorization: Bearer <token>`

#### Create Course
- **POST** `/api/courses`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
```json
{
  "course_name": "Advanced JavaScript",
  "description": "Deep dive into JavaScript concepts",
  "instructor": "Jane Smith"
}
```

#### Update Course
- **PUT** `/api/courses/:id`
- **Headers:** `Authorization: Bearer <token>`
- **Body:** Same as Create Course

#### Delete Course
- **DELETE** `/api/courses/:id`
- **Headers:** `Authorization: Bearer <token>`

## Validation Rules

### User Registration
- Name: 2-100 characters, required
- Email: Valid email format, required, unique
- Password: Minimum 6 characters, required

### Course
- Course Name: 2-200 characters, required
- Description: 10-1000 characters, required
- Instructor: 2-100 characters, required

## Error Handling

The API returns errors in the following format:
```json
{
  "success": false,
  "message": "Error message",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email address"
    }
  ]
}
```

Common HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (invalid credentials or missing token)
- `403` - Forbidden (invalid token)
- `404` - Not Found
- `409` - Conflict (e.g., email already exists)
- `500` - Internal Server Error

## Security Features

- Password hashing using bcryptjs
- JWT token-based authentication
- SQL injection prevention using parameterized queries
- Input validation on both client and server side
- CORS enabled for cross-origin requests

## Deployment

### Backend Deployment (Render)

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set build command: `cd backend && npm install`
4. Set start command: `cd backend && npm start`
5. Add environment variables:
   - `PORT` (Render will provide this)
   - `JWT_SECRET` (generate a strong secret)
   - `NODE_ENV=production`

### Frontend Deployment (Vercel/Netlify)

#### Vercel:
1. Import your GitHub repository
2. Set root directory to `frontend`
3. Build command: `npm run build`
4. Output directory: `build`
5. Add environment variable: `REACT_APP_API_URL` (your backend URL)

#### Netlify:
1. Import your GitHub repository
2. Set base directory to `frontend`
3. Build command: `npm run build`
4. Publish directory: `build`
5. Add environment variable: `REACT_APP_API_URL` (your backend URL)

## Testing the Application

1. **Register a new user:**
   - Navigate to `/register`
   - Fill in name, email, and password
   - Submit the form

2. **Login:**
   - Navigate to `/login`
   - Enter your credentials
   - You'll be redirected to the courses page

3. **Create a course:**
   - Click "Add New Course"
   - Fill in course details
   - Submit the form

4. **Edit a course:**
   - Click "Edit" on any course card
   - Modify the details
   - Submit the form

5. **Delete a course:**
   - Click "Delete" on any course card
   - Confirm the deletion

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the MIT License.

## Contact

For questions or issues, please open an issue on GitHub.

