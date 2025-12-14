# 📋 System Requirements & Setup Guide

## Prerequisites

### Required Software
- **Node.js** v14 or higher (includes npm)
- **MongoDB** (Local installation or MongoDB Atlas account)
- **Git** (Optional, for version control)

---

## Installation Steps

### 1. Install Node.js
Download and install from: https://nodejs.org/

**Verify Installation:**
```bash
node --version
npm --version
```

### 2. Install MongoDB

#### Option A: Local MongoDB Installation
Download from: https://www.mongodb.com/try/download/community

**Verify Installation:**
```bash
mongod --version
```

**Start MongoDB Service:**
- Windows: MongoDB runs as a service automatically after installation
- Mac/Linux: Run `mongod` in terminal

#### Option B: MongoDB Atlas (Cloud)
1. Create account: https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `.env` file with your MongoDB URI

### 3. Clone or Download Project

```bash
# If using git
git clone <your-repo-url>
cd Sweet_Shop_Managment_System

# Or extract the downloaded folder
```

---

## Project Setup

### Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file (see Environment Variables section below)
# Copy .env.example to .env and update if needed

# Start the backend server
npm run dev
```

**Backend runs on**: http://localhost:5000

### Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start the frontend
npm start
```

**Frontend runs on**: http://localhost:3000

### Database Setup

```bash
# Navigate to backend
cd backend

# Seed the database with sample data and test users
npm run seed
```

**This creates:**
- 2 test user accounts
- 12 sample sweet products
- Sample data ready to use

---

## Environment Variables

### Backend `.env` File

Create a `.env` file in the `backend` folder with:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/sweet-shop

# JWT Configuration
JWT_SECRET=your-secret-key-here-min-32-characters

# Bcrypt Configuration
BCRYPT_ROUNDS=10
```

**For MongoDB Atlas**, use:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sweet-shop?retryWrites=true&w=majority
```

---

## Running the Application

### Option 1: Using Startup Scripts (Windows)
```bash
# In project root, double-click
start.bat
```

### Option 2: Using Startup Scripts (Mac/Linux)
```bash
chmod +x start.sh
./start.sh
```

### Option 3: Manual Startup

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

---

## Testing the Application

### Run Tests
```bash
cd backend
npm test
```

### Test with Sample Data
```bash
cd backend
npm run seed
```

---

## Login Credentials (After Seeding)

### Admin Account
```
Email:    admin@sweetshop.com
Password: admin123456
```

### Customer Account
```
Email:    customer@sweetshop.com
Password: customer123456
```

---

## Troubleshooting

### MongoDB Connection Error
**Problem**: "MongoDB connection refused"
**Solution**:
1. Ensure MongoDB is running
2. Check `MONGODB_URI` in `.env` file
3. For local MongoDB: Run `mongod` command
4. For Atlas: Check connection string and whitelist your IP

### Port Already in Use
**Problem**: "EADDRINUSE: address already in use :::5000"
**Solution**:
1. Kill process on port 5000:
   - Windows: `netstat -ano | findstr :5000` then `taskkill /PID <PID> /F`
   - Mac/Linux: `lsof -i :5000` then `kill -9 <PID>`
2. Or change PORT in `.env` and `frontend/src/utils/apiClient.js`

### Dependencies Installation Error
**Problem**: "npm ERR! code ERESOLVE"
**Solution**:
```bash
npm install --legacy-peer-deps
```

### Frontend Compilation Error
**Problem**: "Missing script: start"
**Solution**:
```bash
cd frontend
npm install react react-dom react-scripts
npm start
```

---

## File Structure

```
Sweet_Shop_Managment_System/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── utils/
│   │   └── server.js
│   ├── package.json
│   ├── seed.js
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── utils/
│   │   └── index.js
│   ├── public/
│   ├── package.json
│   └── index.html
│
└── Documentation Files
```

---

## Dependencies Reference

### Backend Dependencies
```json
{
  "express": "^5.0.0",
  "mongoose": "^9.0.0",
  "jsonwebtoken": "^9.0.0",
  "bcryptjs": "^2.4.3",
  "cors": "^2.8.5",
  "dotenv": "^17.0.0",
  "jest": "^29.0.0",
  "supertest": "^6.3.0",
  "nodemon": "^3.0.0"
}
```

### Frontend Dependencies
```json
{
  "react": "^18.0.0",
  "react-dom": "^18.0.0",
  "react-router-dom": "^7.0.0",
  "axios": "^1.13.0",
  "react-scripts": "^5.0.0"
}
```

---

## Database Setup Commands

```bash
# Connect to MongoDB (local)
mongosh

# Check databases
show databases

# Switch to sweet-shop database
use sweet-shop

# Check collections
show collections

# View users
db.users.find()

# View sweets
db.sweets.find()
```

---

## Deployment Checklist

### Before Production:
- [ ] Set strong `JWT_SECRET` in `.env`
- [ ] Update `MONGODB_URI` to production database
- [ ] Set `NODE_ENV=production`
- [ ] Enable HTTPS
- [ ] Configure CORS for production domain
- [ ] Set up environment variables on hosting platform

### Deploy Backend:
```bash
# Build for production
npm install --production

# Start server
npm start  # Not npm run dev
```

### Deploy Frontend:
```bash
# Build for production
npm run build

# Deploy build folder to hosting service
# (Vercel, Netlify, etc.)
```

---

## Performance Tips

1. **Database Indexing**: Add indexes for frequently queried fields
2. **Caching**: Implement Redis for frequently accessed data
3. **API Rate Limiting**: Add rate limiting middleware
4. **Image Optimization**: Compress product images
5. **Lazy Loading**: Load images on demand in frontend

---

## Security Checklist

- [x] Password hashing with bcryptjs
- [x] JWT authentication
- [x] Input validation
- [x] CORS protection
- [x] Environment variables for secrets
- [ ] Rate limiting (Implement if deploying)
- [ ] HTTPS/SSL (Required for production)
- [ ] API key protection (If applicable)

---

## Support & Documentation

- **Main Docs**: See `README.md`
- **Quick Start**: See `QUICKSTART.md`
- **API Docs**: See `README.md` - API Endpoints section
- **Testing**: See `TEST_REPORT.md`
- **Project Structure**: See `PROJECT_STRUCTURE.md`

---

## Quick Reference Commands

```bash
# Backend
cd backend
npm install              # Install dependencies
npm run dev             # Start development server
npm test                # Run tests
npm run test:coverage   # Check test coverage
npm run seed            # Seed database

# Frontend
cd frontend
npm install              # Install dependencies
npm start               # Start development server
npm run build           # Build for production

# Database
mongod                  # Start MongoDB (local)
npm run seed            # Populate with test data
```

---

## System Requirements Summary

| Component | Minimum | Recommended |
|-----------|---------|-------------|
| Node.js | 14.0 | 18.0+ |
| npm | 6.0 | 8.0+ |
| RAM | 2GB | 4GB+ |
| Disk Space | 500MB | 1GB+ |
| MongoDB | 4.4 | 6.0+ |

---

## Frequently Asked Questions

**Q: Do I need to install MongoDB?**
A: Yes, either locally or use MongoDB Atlas (cloud).

**Q: Can I run this on a Mac/Linux?**
A: Yes, all commands are compatible with Unix-based systems.

**Q: How do I reset the database?**
A: Delete the MongoDB database and run `npm run seed` again.

**Q: How do I change the port?**
A: Update `PORT` in `.env` file for backend, and update `frontend/src/utils/apiClient.js` for frontend.

---

**Version**: 1.0.0
**Last Updated**: December 14, 2025
**Status**: Production Ready ✅
