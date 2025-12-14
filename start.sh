#!/bin/bash
# Sweet Shop Management System - Startup Script

echo "🍬 Sweet Shop Management System"
echo "================================"
echo ""

# Check if MongoDB is running
echo "Checking MongoDB..."
if ! pgrep -x "mongod" > /dev/null; then
  echo "⚠️  MongoDB is not running. Please start it with: mongod"
  echo "Starting MongoDB in the background..."
  mongod --dbpath ./data &
  sleep 2
fi

# Install and start backend
echo ""
echo "Setting up backend..."
cd backend
if [ ! -d "node_modules" ]; then
  echo "Installing backend dependencies..."
  npm install
fi

echo "Seeding database..."
npm run seed

echo "Starting backend server..."
npm run dev &
BACKEND_PID=$!
echo "✓ Backend started (PID: $BACKEND_PID)"

# Wait a bit for backend to start
sleep 3

# Install and start frontend
cd ../frontend
echo ""
echo "Setting up frontend..."
if [ ! -d "node_modules" ]; then
  echo "Installing frontend dependencies..."
  npm install
fi

echo "Starting frontend..."
npm start &
FRONTEND_PID=$!
echo "✓ Frontend started (PID: $FRONTEND_PID)"

echo ""
echo "================================"
echo "✅ All services started!"
echo "================================"
echo ""
echo "Backend:  http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo ""
echo "Admin Credentials:"
echo "  Email: admin@sweetshop.com"
echo "  Password: admin123456"
echo ""
echo "Customer Credentials:"
echo "  Email: customer@sweetshop.com"
echo "  Password: customer123456"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Keep script running
wait
