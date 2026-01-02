# Health Portal - React Migration

This project has been migrated from plain JavaScript (Express + EJS) to React.js with a RESTful API backend.

## Project Structure

```
health-portal/
├── client/                 # React frontend (Vite)
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── contexts/       # React contexts (Auth)
│   │   ├── pages/          # Page components
│   │   │   ├── admin/      # Admin pages
│   │   └── services/       # API service layer
│   └── package.json
├── models/                 # MongoDB models (ES6 modules)
├── server.js              # Express API server
└── package.json           # Root package.json
```

## Tech Stack

**Frontend:**
- React 19
- React Router DOM
- Axios
- Vite
- Tailwind CSS (via CDN)

**Backend:**
- Express.js
- MongoDB with Mongoose
- Express Session
- CORS

## Installation

1. Install root dependencies:
```bash
npm install
```

2. Install client dependencies:
```bash
cd client
npm install
cd ..
```

## Running the Application

### Development Mode

Run both server and client concurrently:
```bash
npm run dev
```

This will start:
- Backend API server on `http://localhost:3000`
- React dev server on `http://localhost:5173`

### Production Mode

1. Build the React app:
```bash
cd client
npm run build
cd ..
```

2. Set environment variable:
```bash
set NODE_ENV=production
```

3. Start the server:
```bash
npm start
```

The server will serve the React build on port 3000.

## API Endpoints

All API endpoints are prefixed with `/api`:

### Public Endpoints
- `GET /api/home` - Get homepage data
- `GET /api/disease/:id` - Get disease details
- `POST /api/symptoms/check` - Search symptoms
- `GET /api/resources` - Get healthcare resources
- `POST /api/report-disease` - Report new disease
- `GET /api/prevention` - Get prevention tips
- `GET /api/community` - Get recovery stories
- `POST /api/community/add` - Add recovery story

### Admin Endpoints
- `POST /api/admin/login` - Admin login
- `POST /api/admin/logout` - Admin logout
- `GET /api/auth/status` - Check auth status
- All admin endpoints require authentication

## Admin Credentials

- Username: `admin`
- Password: `aman123`

## Features

✅ Full React frontend with routing
✅ RESTful API backend
✅ Session-based authentication
✅ Protected admin routes
✅ All CRUD operations for diseases, resources, prevention tips, alerts, facts, and hotlines
✅ Responsive design with Tailwind CSS

## Migration Notes

- All EJS views have been converted to React components
- Express routes now return JSON instead of rendering views
- Models converted to ES6 modules
- Session management maintained for admin authentication
- CORS configured for development and production





