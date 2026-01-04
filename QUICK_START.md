# Quick Start Guide

Get the Course Management Application up and running in minutes!

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Step 1: Clone and Setup Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
# Windows (PowerShell):
echo "PORT=5000`nJWT_SECRET=your_super_secret_jwt_key_change_this_in_production`nNODE_ENV=development" > .env

# Linux/Mac:
cat > .env << EOF
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
EOF

# Start the server
npm start
```

Backend will run on `http://localhost:5000`

## Step 2: Setup Frontend

Open a new terminal:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# (Optional) Create .env file for custom API URL
# Default is http://localhost:5000/api

# Start the development server
npm start
```

Frontend will run on `http://localhost:3000`

## Step 3: Test the Application

1. Open `http://localhost:3000` in your browser
2. Click "Register" to create a new account
3. Fill in:
   - Name: Your name
   - Email: your@email.com
   - Password: password123 (min 6 characters)
4. After registration, you'll be redirected to login
5. Login with your credentials
6. You'll see the courses page (empty initially)
7. Click "Add New Course" to create your first course

## Troubleshooting

### Backend won't start
- Check if port 5000 is available
- Verify Node.js version: `node --version`
- Check if all dependencies installed: `npm list`

### Frontend won't start
- Check if port 3000 is available
- Verify React version compatibility
- Clear cache: `npm cache clean --force` then `npm install`

### Database errors
- Delete `database.sqlite` file and restart backend
- Check file permissions in backend directory

### CORS errors
- Ensure backend is running on port 5000
- Check `REACT_APP_API_URL` in frontend `.env` file

## API Testing

You can test the API directly using curl or Postman:

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Get Courses (requires token)
```bash
curl -X GET http://localhost:5000/api/courses \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Development Tips

- Use `npm run dev` in backend for auto-reload (requires nodemon)
- Frontend auto-reloads on file changes
- Check browser console for frontend errors
- Check terminal for backend errors
- Database file: `backend/database.sqlite`

## Next Steps

- Read `README.md` for detailed documentation
- Check `DEPLOYMENT.md` for production deployment
- Review `PROJECT_SUMMARY.md` for feature overview

Happy coding! 🚀

