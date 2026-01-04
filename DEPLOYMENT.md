# Deployment Guide

This guide will help you deploy the Course Management Application to production.

## Prerequisites

- GitHub account
- Render account (for backend)
- Vercel or Netlify account (for frontend)

## Backend Deployment (Render)

### Step 1: Prepare Your Repository

1. Push your code to GitHub
2. Ensure all files are committed

### Step 2: Deploy on Render

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure the service:
   - **Name**: course-management-backend (or your preferred name)
   - **Environment**: Node
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
   - **Root Directory**: `backend`

### Step 3: Environment Variables

Add the following environment variables in Render:

- `PORT`: (Auto-provided by Render, but you can set a custom one)
- `JWT_SECRET`: Generate a strong secret key (e.g., use `openssl rand -base64 32`)
- `NODE_ENV`: `production`

### Step 4: Deploy

Click "Create Web Service" and wait for deployment to complete.

**Note**: Render will provide a URL like `https://your-app.onrender.com`

## Frontend Deployment (Vercel)

### Step 1: Deploy on Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configure the project:
   - **Framework Preset**: Create React App
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build` (or leave default)
   - **Output Directory**: `build`

### Step 2: Environment Variables

Add environment variable:
- `REACT_APP_API_URL`: Your Render backend URL (e.g., `https://your-app.onrender.com/api`)

### Step 3: Deploy

Click "Deploy" and wait for the build to complete.

## Frontend Deployment (Netlify - Alternative)

### Step 1: Deploy on Netlify

1. Go to [Netlify Dashboard](https://app.netlify.com/)
2. Click "Add new site" → "Import an existing project"
3. Connect your GitHub repository
4. Configure the build:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `frontend/build`

### Step 2: Environment Variables

Go to Site settings → Environment variables and add:
- `REACT_APP_API_URL`: Your Render backend URL

### Step 3: Deploy

Click "Deploy site"

## Post-Deployment Checklist

- [ ] Backend is accessible and health check endpoint works
- [ ] Frontend can connect to backend API
- [ ] User registration works
- [ ] User login works
- [ ] Course CRUD operations work
- [ ] Environment variables are set correctly
- [ ] Database is persistent (SQLite file should persist on Render)

## Troubleshooting

### Backend Issues

1. **Database not persisting**: Ensure the database file path is correct. Render provides persistent disk storage.

2. **CORS errors**: Make sure CORS is enabled in your backend (already configured).

3. **Environment variables**: Double-check all environment variables are set correctly.

### Frontend Issues

1. **API connection errors**: Verify `REACT_APP_API_URL` is set correctly and includes `/api` at the end.

2. **Build failures**: Check that all dependencies are listed in `package.json`.

3. **Routing issues**: For SPA routing, configure redirects:
   - **Vercel**: Create `vercel.json` with redirect rules
   - **Netlify**: Create `_redirects` file in `public` folder

### Vercel Redirect Configuration

Create `frontend/public/vercel.json`:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Netlify Redirect Configuration

Create `frontend/public/_redirects`:
```
/*    /index.html   200
```

## Testing Production Deployment

1. Test user registration
2. Test user login
3. Test creating a course
4. Test viewing courses
5. Test editing a course
6. Test deleting a course
7. Test logout and login again

## Monitoring

- Monitor your Render dashboard for backend logs
- Monitor your Vercel/Netlify dashboard for frontend logs
- Set up error tracking (optional): Consider Sentry or similar

## Security Notes

- Never commit `.env` files
- Use strong JWT secrets in production
- Consider rate limiting for production
- Enable HTTPS (automatically handled by Render/Vercel/Netlify)

