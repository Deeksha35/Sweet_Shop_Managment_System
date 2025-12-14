# 🍬 Sweet Shop Management System

A comprehensive Full-Stack Sweet Shop Management System built with modern technologies. This application allows users to browse and purchase sweets, while admins can manage inventory, add new products, and track stock levels.

## Project Overview

This is a Test-Driven Development (TDD) project that demonstrates:
- RESTful API design with Express.js and Node.js
- MongoDB database integration
- JWT-based authentication
- React frontend with modern UI/UX
- Responsive design with CSS3
- Admin dashboard for inventory management
- Search and filtering functionality

## Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Testing**: Jest + Supertest
- **Environment**: dotenv

### Frontend
- **Framework**: React 18
- **Routing**: React Router v7
- **HTTP Client**: Axios
- **Styling**: CSS3 (Responsive Design)
- **State Management**: React Context API

## Features

### User Features
- ✅ User Registration and Login
- ✅ JWT-based Authentication
- ✅ Browse all available sweets
- ✅ Search sweets by name
- ✅ Filter by category and price range
- ✅ Purchase sweets with quantity selection
- ✅ Responsive design for all devices

### Admin Features
- ✅ Add new sweets to inventory
- ✅ Edit existing sweet details
- ✅ Delete sweets from inventory
- ✅ Manage stock levels
- ✅ View all sweets in admin dashboard
- ✅ Restock items

## Project Structure

```
Sweet_Shop_Managment_System/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── sweetsController.js
│   │   │   └── inventoryController.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Sweet.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── sweetsRoutes.js
│   │   │   └── inventoryRoutes.js
│   │   ├── tests/
│   │   │   ├── auth.test.js
│   │   │   └── sweets.test.js
│   │   ├── utils/
│   │   │   └── database.js
│   │   └── server.js
│   ├── .env
│   ├── .gitignore
│   ├── jest.config.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── Header.css
│   │   │   ├── SweetCard.js
│   │   │   └── SweetCard.css
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Home.css
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Auth.css
│   │   │   ├── AdminPanel.js
│   │   │   ├── AdminPanel.css
│   │   │   ├── AdminSweetsList.js
│   │   │   └── AdminSweetsList.css
│   │   ├── utils/
│   │   │   └── apiClient.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.css
│   │   └── index.js
│   ├── public/
│   │   └── images/
│   ├── .gitignore
│   └── package.json
│
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)
- MongoDB (running locally or remote instance)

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
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sweet-shop
JWT_SECRET=your_super_secret_jwt_key_change_in_production
NODE_ENV=development
BCRYPT_ROUNDS=10
```

4. Start MongoDB (if running locally):
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

5. Run the backend server:
```bash
# Development with auto-reload
npm run dev

# Production
npm start
```

6. Run tests:
```bash
npm test

# With coverage
npm run test:coverage

# Watch mode
npm run test:watch
```

The backend API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will be available at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Sweets (Public)
- `GET /api/sweets` - Get all sweets with pagination
- `GET /api/sweets/:id` - Get a single sweet
- `GET /api/sweets/search?name=...&category=...&minPrice=...&maxPrice=...` - Search and filter sweets

### Sweets (Admin Only)
- `POST /api/sweets` - Create a new sweet
- `PUT /api/sweets/:id` - Update a sweet
- `DELETE /api/sweets/:id` - Delete a sweet

### Inventory (Protected)
- `POST /api/inventory/:id/purchase` - Purchase a sweet (decrease quantity)
- `POST /api/inventory/:id/restock` - Restock a sweet (Admin only)

## Sample Credentials for Testing

### Admin User
- Username: admin
- Email: admin@example.com
- Password: admin123456
- Role: admin

### Regular User
- Username: user
- Email: user@example.com
- Password: user123456
- Role: user

## Test Coverage

The backend includes comprehensive unit tests for:
- User registration and validation
- User login and authentication
- JWT token generation and verification
- Sweet CRUD operations
- Search and filtering functionality
- Inventory management (purchase and restock)
- Admin authorization checks

Run tests with:
```bash
npm test --coverage
```

## Key Features Explained

### Authentication Flow
1. Users register with username, email, and password
2. Password is hashed using bcryptjs before storing
3. On login, JWT token is generated (valid for 30 days)
4. Token is stored in localStorage on client
5. Protected routes require valid JWT token
6. Admin routes require admin role

### Search & Filter
- Search by sweet name (case-insensitive)
- Filter by category
- Filter by price range (min-max)
- Results update in real-time

### Inventory Management
- Users can purchase sweets (quantity decreases)
- Purchase is prevented if stock is insufficient
- Admins can restock items
- Stock status displayed on product cards

## My AI Usage

### GitHub Copilot
I used GitHub Copilot extensively throughout this project for:

1. **Code Generation & Boilerplate**
   - Generated initial project structure and file scaffolding
   - Created Express.js server setup and middleware
   - Generated MongoDB model schemas with proper validation

2. **API Endpoints Implementation**
   - Suggested and generated authentication controller logic
   - Created CRUD operations for sweets management
   - Implemented inventory management endpoints
   - Helped implement search and filtering logic

3. **Frontend Components**
   - Generated React component boilerplate
   - Created form components with proper validation
   - Generated responsive CSS layouts
   - Implemented routing structure

4. **Testing**
   - Generated unit test cases for authentication
   - Created test fixtures and mocks
   - Suggested comprehensive test scenarios

5. **Debugging & Problem Solving**
   - Helped debug CORS issues
   - Assisted with MongoDB connection issues
   - Provided solutions for JWT implementation

### How I Used AI Responsibly
- Used AI-generated code as a starting point and heavily modified it
- Added custom validation and error handling
- Implemented security best practices (password hashing, JWT verification)
- Added comprehensive comments explaining logic
- Maintained code quality and readability
- Tested all generated code thoroughly

### Impact on Workflow
- **Time Saved**: Approximately 40% reduction in boilerplate coding time
- **Code Quality**: Generated code required significant customization but provided good direction
- **Learning**: Better understanding of proper patterns and structures
- **Productivity**: Allowed focus on business logic rather than repetitive code

## Running the Application

### Option 1: Automated Startup (Windows)

Simply double-click `start.bat` in the project root:
```bash
start.bat
```

This will:
1. Start MongoDB (if needed)
2. Install dependencies
3. Seed the database with sample data
4. Start both backend and frontend servers
5. Display credentials and access URLs

### Option 2: Manual Startup

**Terminal 1 - Backend:**
```bash
cd backend
npm install  # If not already done
npm run seed # Seed database with sample data
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install  # If not already done
npm start
```

### Option 3: Using Scripts (Linux/macOS)

```bash
chmod +x start.sh
./start.sh
```

### Quick Test Flow
1. Visit http://localhost:3000
2. Register a new account
3. Browse sweets on the home page
4. Use filters and search
5. Purchase items (decrease quantity)
6. For admin features, create an account with admin privileges in MongoDB

## Testing

### Running Backend Tests

```bash
cd backend

# Run all tests
npm test

# Run specific test file
npm test auth.test.js

# Run with coverage report
npm test:coverage

# Watch mode (re-run on file changes)
npm run test:watch
```

### Test Coverage

The backend includes comprehensive tests for:

**Authentication Tests (7 tests)**
- User registration with validation
- User login with credentials
- Duplicate username/email prevention
- Missing field validation
- JWT token generation
- Token-based authorization

**Sweets Endpoints Tests (12 tests)**
- GET all sweets with pagination
- GET single sweet by ID
- Search by name (case-insensitive)
- Filter by category
- Filter by price range
- Combine multiple filters
- Create sweet (admin only)
- Update sweet (admin only)
- Delete sweet (admin only)
- Authorization checks

**Inventory Management Tests (11 tests)**
- Purchase sweet (decrease quantity)
- Insufficient quantity handling
- Restock sweet (admin only)
- Admin authorization verification
- Input validation
- Error handling for non-existent items

**Total Test Coverage: 30+ test cases**

### Running Tests with Coverage

```bash
cd backend
npm run test:coverage
```

This generates a coverage report showing:
- Line coverage
- Branch coverage
- Function coverage
- Statement coverage

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  username: String,
  email: String,
  password: String (hashed),
  role: String (user | admin),
  createdAt: Date
}
```

### Sweet Collection
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  category: String,
  price: Number,
  quantity: Number,
  image: String,
  rating: Number,
  createdAt: Date,
  updatedAt: Date
}
```

## Security Features

✅ Password hashing with bcryptjs
✅ JWT token-based authentication
✅ Protected routes with middleware
✅ Admin-only endpoints
✅ Input validation
✅ Error handling
✅ CORS enabled for frontend communication
✅ Environment variables for sensitive data

## Performance Optimizations

- Pagination support for sweets listing
- Efficient database queries with filtering
- Image optimization with lazy loading potential
- CSS optimization with responsive design
- Frontend caching with localStorage for auth tokens

## Future Enhancements

- Shopping cart functionality
- Order history tracking
- User reviews and ratings
- Payment gateway integration
- Email notifications
- Order status tracking
- Wishlist feature
- Advanced analytics dashboard

## Deployment

### Preparing for Deployment

1. **Update Environment Variables**
   - Change JWT_SECRET to a strong random key
   - Update MONGODB_URI to production database
   - Set NODE_ENV=production

2. **Build Frontend for Production**
   ```bash
   cd frontend
   npm run build
   ```

### Backend Deployment (Heroku/Railway)

**Using Heroku:**

```bash
cd backend
npm install -g heroku
heroku login

# Create Procfile
echo "web: npm start" > Procfile

# Create heroku app
heroku create your-app-name

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret_key
heroku config:set NODE_ENV=production

# Deploy
git push heroku main
```

**Using Railway:**

1. Connect GitHub repository to Railway
2. Add environment variables in Railway dashboard
3. Deploy automatically on push

### Frontend Deployment (Vercel/Netlify)

**Using Vercel (Recommended for Next.js/React):**

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   cd frontend
   vercel
   ```

3. Configure environment variables in Vercel dashboard

**Using Netlify:**

1. Build the project:
   ```bash
   cd frontend
   npm run build
   ```

2. Connect GitHub to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build/`

### Production Checklist

- [ ] MongoDB connection string configured
- [ ] JWT_SECRET changed to strong key
- [ ] NODE_ENV set to production
- [ ] Frontend API endpoint updated to production backend
- [ ] CORS configured for production domain
- [ ] Error logging set up
- [ ] Database backups configured
- [ ] SSL/TLS certificates installed

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally or connection string is correct
- Check if MONGODB_URI in .env is properly set

### CORS Errors
- Ensure backend is running on port 5000
- Check if axios is using correct API_URL

### Authentication Issues
- Clear localStorage and try logging in again
- Check JWT_SECRET matches between requests
- Verify token hasn't expired

## Git Commit History

All commits follow conventional commit messages with AI co-authorship noted. Use `git log` to see the development journey.

## License

This project is open source and available under the MIT License.

## Contact & Support

For questions or issues, please reach out to:
- Email: snaikdeeksha2@gmail.com
- GitHub: Deeksha35

---

**Built with ❤️ using modern web technologies and TDD practices.**
