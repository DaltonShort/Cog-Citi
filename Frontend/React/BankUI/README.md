# Bank UI - React Frontend with Authentication

A modern React banking dashboard application with user authentication, registration, and admin user management. Features secure password hashing, JWT authentication, and MySQL database integration.

## 🚀 Features

- **User Authentication & Registration** with secure password hashing
- **JWT Token-based Authentication** with localStorage persistence
- **Admin Panel** for user management (CRUD operations)
- **Role-based Access Control** (Admin vs Regular Users)
- **Responsive Design** with modern UI components
- **MySQL Database** for persistent user storage
- **Input Validation** and error handling
- **Mock Banking Data** for demonstration

## 🏗️ Architecture

- **Frontend:** React 18 with Vite, React Router, modern hooks
- **Backend:** Node.js/Express with MySQL database
- **Security:** bcrypt password hashing, JWT authentication
- **Database:** MySQL with connection pooling

## 📋 Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

## 🛠️ Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### 2. Set up MySQL Database

1. Create a MySQL database named `bank_ui_db`
2. Update `backend/.env` with your MySQL credentials:
   ```env
   DB_HOST=localhost
   DB_USER=your_mysql_username
   DB_PASSWORD=your_mysql_password
   DB_NAME=bank_ui_db
   ```

### 3. Start the Application

#### Option A: Start Frontend and Backend Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:3001`

**Terminal 2 - Frontend:**
```bash
npm run dev
```
Frontend will run on `http://localhost:5173`

#### Option B: Start Both with Concurrently (Recommended)

Add to `package.json` scripts:
```json
"scripts": {
  "dev": "vite",
  "dev:full": "concurrently \"npm run dev:backend\" \"npm run dev:frontend\"",
  "dev:backend": "cd backend && npm run dev",
  "dev:frontend": "vite"
}
```

Then run:
```bash
npm run dev:full
```

### 4. Access the Application

Open `http://localhost:5173` in your browser.

## 👤 Default Users

The system automatically creates a default admin user:
- **Username:** Dalton
- **Password:** 123
- **Role:** Admin

## 🎯 Usage Guide

### User Registration
1. Click "New User? Create an account" on the login page
2. Fill in username, password, and select account type
3. Click "Create Account"

### User Login
1. Enter username and password
2. Click "Login"
3. Access dashboard based on user role

### Admin Features
1. Login as admin user (Dalton/123)
2. Click "Admin Panel" button on dashboard
3. Manage users: view, edit, delete user accounts
4. Only admins can access the Admin Panel

### Regular User Features
- View dashboard with account and transaction information
- No access to admin panel or user management

## 📁 Project Structure

```
bank-ui/
├── backend/                 # Node.js/Express API server
│   ├── server.js           # Main server file
│   ├── package.json        # Backend dependencies
│   ├── .env               # Environment configuration
│   └── README.md          # Backend documentation
├── src/
│   ├── components/        # Shared UI components
│   ├── pages/            # Page components
│   │   ├── Home/         # Home page with auth
│   │   │   ├── Home.jsx
│   │   │   └── components/
│   │   │       ├── AuthContainer.jsx
│   │   │       ├── LoginForm.jsx
│   │   │       ├── RegistrationForm.jsx
│   │   │       ├── DashboardContent.jsx
│   │   │       └── AdminPanel.jsx
│   │   └── ...
│   ├── services/         # API services
│   │   ├── apiService.js # Mock banking data
│   │   └── authService.js # Authentication API
│   └── ...
├── package.json          # Frontend dependencies
└── README.md            # This file
```

## 🔒 Security Features

- **Password Hashing:** bcrypt with salt rounds for secure storage
- **JWT Authentication:** Stateless token-based auth with expiration
- **Input Validation:** Server and client-side validation
- **Role-based Access:** Admin-only routes and features
- **CORS Protection:** Configured for secure API access
- **SQL Injection Prevention:** Parameterized queries

## 🧪 Testing

### Authentication Testing
1. **Login Test:** Use Dalton/123 to login as admin
2. **Registration Test:** Create a new user account
3. **Admin Panel Test:** Access admin panel and perform CRUD operations
4. **Access Control Test:** Try accessing admin features as regular user

### API Testing
- Use tools like Postman to test endpoints
- All endpoints require proper authentication headers

## 🚀 Deployment

### Frontend Deployment
```bash
npm run build
# Deploy the dist/ folder to your hosting service
```

### Backend Deployment
```bash
cd backend
npm start
# Use PM2 or similar for production process management
```

### Environment Setup
- Set strong JWT secrets in production
- Configure production database credentials
- Set up proper CORS origins
- Enable SSL/TLS

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is for educational purposes. Please ensure compliance with your organization's security policies before deploying to production.

## 🆘 Troubleshooting

### Common Issues

**Backend Connection Issues:**
- Ensure MySQL is running
- Check database credentials in `backend/.env`
- Verify database `bank_ui_db` exists

**Frontend API Errors:**
- Ensure backend is running on port 3001
- Check browser network tab for failed requests
- Verify JWT token is valid

**Database Issues:**
- Run backend server once to auto-create tables
- Check MySQL user permissions
- Verify database connection string

### Support

For issues, check the backend README.md for detailed API documentation and troubleshooting steps.