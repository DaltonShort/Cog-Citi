# Bank UI Backend

This is the backend API for the Bank UI application, providing secure user authentication and user management with MySQL database storage.

## Features

- **User Registration & Authentication** with JWT tokens
- **Password Hashing** using bcrypt
- **MySQL Database** for persistent storage
- **Admin-Only User Management** (CRUD operations)
- **Input Validation** and error handling
- **CORS Support** for frontend integration

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

### Installation

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up MySQL Database:**
   - Create a MySQL database named `bank_ui_db`
   - Update the `.env` file with your MySQL credentials:
     ```
     DB_HOST=localhost
     DB_USER=your_mysql_username
     DB_PASSWORD=your_mysql_password
     DB_NAME=bank_ui_db
     ```

4. **Start the backend server:**
   ```bash
   npm run dev  # For development (with nodemon)
   # or
   npm start    # For production
   ```

The server will start on `http://localhost:3001` and automatically create the necessary database tables.

### Default Admin User

The system automatically creates a default admin user:
- **Username:** Dalton
- **Password:** 123
- **Account Type:** admin

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### User Management (Admin Only)

- `GET /api/users` - Get all users
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Security Features

- **Password Hashing:** All passwords are hashed using bcrypt with salt rounds
- **JWT Authentication:** Secure token-based authentication
- **Input Validation:** Server-side validation using express-validator
- **Admin Authorization:** Protected routes with role-based access control
- **CORS Protection:** Configured for frontend origin

## Database Schema

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  account_type ENUM('admin', 'user') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Environment Variables

Create a `.env` file in the backend directory:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=bank_ui_db

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Server Configuration
PORT=3001
```

## Development

- Use `npm run dev` for development with auto-restart
- The server will automatically create database tables on startup
- Default admin user is created if it doesn't exist

## Production Deployment

1. Set strong JWT secret and database credentials
2. Use a process manager like PM2
3. Configure proper CORS origins
4. Set up SSL/TLS
5. Use environment-specific configuration