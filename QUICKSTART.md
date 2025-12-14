# Quick Start Guide - Sweet Shop Management System

## 🚀 5-Minute Quick Start

### Prerequisites
- Node.js v14+ installed
- MongoDB running locally or accessible remotely
- Git installed

### Windows (Fastest)

1. **One-Click Start:**
   ```bash
   start.bat
   ```

2. **Wait for servers to start**, then open:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

3. **Login with sample credentials:**
   - **Admin**: admin@sweetshop.com / admin123456
   - **Customer**: customer@sweetshop.com / customer123456

### macOS/Linux

1. **Make script executable:**
   ```bash
   chmod +x start.sh
   ```

2. **Run startup script:**
   ```bash
   ./start.sh
   ```

3. **Open in browser:**
   - http://localhost:3000

### Manual Setup (All Platforms)

**Step 1: Backend Setup**
```bash
cd backend
npm install
npm run seed
npm run dev
# Backend runs on http://localhost:5000
```

**Step 2: Frontend Setup (New Terminal)**
```bash
cd frontend
npm install
npm start
# Frontend opens at http://localhost:3000
```

## 📱 Features to Try

### As a Customer
1. Browse sweets on home page
2. Search by name or category
3. Filter by price range
4. Add items to cart and purchase
5. View your purchase history

### As an Admin
1. Login with admin credentials
2. Click "Admin Panel" in header
3. Add new sweet items
4. Edit existing items
5. Delete items from inventory
6. Manage stock levels

## 🧪 Run Tests

```bash
cd backend
npm test                    # Run all tests
npm run test:coverage      # Run with coverage report
npm run test:watch        # Watch mode
```

## 🛠️ Common Issues

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Start MongoDB
```bash
mongod
```

### Port Already in Use
If port 5000 or 3000 is in use:
```bash
# Change port in backend/.env
PORT=5001

# React will prompt to use different port
```

### CORS Error
If you see CORS errors:
1. Ensure backend is running on http://localhost:5000
2. Clear browser cache
3. Check apiClient.js has correct baseURL

## 📂 Project Structure

```
Sweet_Shop_Managment_System/
├── backend/          # Node.js/Express API
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── tests/
│   │   └── server.js
│   └── seed.js      # Database seeding
├── frontend/         # React application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.js
│   └── public/images/
└── README.md
```

## 🔑 Sample Credentials

### Admin User
```
Email: admin@sweetshop.com
Password: admin123456
Role: admin
```

### Regular Customer
```
Email: customer@sweetshop.com
Password: customer123456
Role: user
```

## 📖 API Endpoints

### Public Routes
- `GET /api/sweets` - List all sweets
- `GET /api/sweets/:id` - Get sweet details
- `GET /api/sweets/search` - Search sweets
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Protected Routes (Login Required)
- `POST /api/inventory/:id/purchase` - Buy a sweet

### Admin Routes (Admin Login Required)
- `POST /api/sweets` - Add new sweet
- `PUT /api/sweets/:id` - Edit sweet
- `DELETE /api/sweets/:id` - Delete sweet
- `POST /api/inventory/:id/restock` - Restock item

## 🎨 Design Features

✨ **Modern UI**
- Responsive gradient design
- Smooth animations
- Mobile-friendly layout
- Dark and light elements

🔒 **Security**
- JWT authentication
- Password hashing (bcryptjs)
- Protected admin routes
- Input validation

📊 **Database**
- MongoDB integration
- Sample data seeding
- Automatic schema validation

## 🚀 Next Steps

1. **Explore the Code**: Check out well-documented source files
2. **Run Tests**: `npm test` to verify everything works
3. **Customize**: Modify colors, add features, deploy

## 📞 Support

- Check README.md for detailed documentation
- Review test files for usage examples
- Check console for error messages
- Ensure MongoDB is running

## ✅ Verification Checklist

- [ ] Node.js installed
- [ ] MongoDB running
- [ ] Port 3000 and 5000 available
- [ ] Both servers started successfully
- [ ] Can access http://localhost:3000
- [ ] Can login with sample credentials
- [ ] Can browse sweets
- [ ] Tests pass: `npm test`

## 📝 Project Info

- **Type**: Full-Stack Web Application
- **Stack**: MERN (MongoDB, Express, React, Node.js)
- **Testing**: Jest + Supertest
- **Authentication**: JWT
- **Database**: MongoDB

---

**You're all set! Happy shopping! 🍬**
