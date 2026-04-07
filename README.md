# MERN Stack Authentication System with MySQL & Dashboard CRUD

A full-stack web application with user authentication, JWT-based security, and a dashboard for managing items — built with React.js, Express.js, Node.js, and MySQL.

---

## Tech Stack

| Layer     | Technology                                 |
|-----------|--------------------------------------------|
| Frontend  | React.js, Vite, Tailwind CSS, React Router |
| Backend   | Node.js, Express.js                        |
| Database  | MySQL (mysql2)                             |
| Auth      | JWT, bcryptjs                              |
| Email     | Nodemailer                                 |

---

## Features

- ✅ User Registration & Login
- ✅ JWT Token-based Authentication
- ✅ Forgot / Reset Password via Email
- ✅ Protected & Public Routes
- ✅ Dashboard with Stats (Total, Active, Pending, Completed)
- ✅ Full CRUD for Items (Create, Read, Update, Delete)
- ✅ Inline Status Update
- ✅ Responsive UI (Mobile, Tablet, Desktop)
- ✅ SQL Injection Prevention (Parameterized Queries)
- ✅ Error Handling & User-friendly Messages

---

## Project Structure

```
mern-mysql-auth-crud/
├── backend/
│   ├── config/db.js
│   ├── controllers/authController.js
│   ├── controllers/itemController.js
│   ├── middleware/auth.js
│   ├── middleware/errorHandler.js
│   ├── routes/authRoutes.js
│   ├── routes/itemRoutes.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
├── frontend/
│   └── src/
│       ├── api/axios.js
│       ├── api/authApi.js
│       ├── api/itemApi.js
│       ├── context/AuthContext.jsx
│       ├── components/Login.jsx
│       ├── components/Register.jsx
│       ├── components/ForgotPassword.jsx
│       ├── components/ResetPassword.jsx
│       ├── components/Dashboard.jsx
│       ├── components/ProtectedRoute.jsx
│       ├── components/PublicRoute.jsx
│       ├── App.jsx
│       └── main.jsx
├── database.sql
└── README.md
```

---

## Database Setup

### 1. Install MySQL
Download from https://dev.mysql.com/downloads/ or use XAMPP/WAMP/MAMP.

### 2. Create Database & Tables
```bash
mysql -u root -p < database.sql
```
Or open MySQL Workbench / phpMyAdmin and run the contents of `database.sql`.

### 3. Verify
```sql
USE mern_auth_db;
SHOW TABLES;
DESCRIBE users;
DESCRIBE items;
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create your `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=mern_auth_db
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
CLIENT_URL=http://localhost:5173
```

> **Gmail tip:** Use an App Password (not your regular password). Enable 2FA → Google Account → Security → App Passwords.

Start the server:
```bash
npm run dev    # development (nodemon)
npm start      # production
```

Server runs on: http://localhost:5000

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

App runs on: http://localhost:5173

---

## API Endpoints

### Auth
| Method | Endpoint                    | Description            | Auth |
|--------|-----------------------------|------------------------|------|
| POST   | /api/auth/register          | Register new user      | No   |
| POST   | /api/auth/login             | Login user             | No   |
| POST   | /api/auth/forgot-password   | Send reset email       | No   |
| POST   | /api/auth/reset-password    | Reset with token       | No   |
| GET    | /api/auth/me                | Get current user       | Yes  |

### Items (all protected)
| Method | Endpoint         | Description             |
|--------|------------------|-------------------------|
| GET    | /api/items       | Get all user items      |
| GET    | /api/items/:id   | Get single item         |
| POST   | /api/items       | Create item             |
| PUT    | /api/items/:id   | Update item             |
| DELETE | /api/items/:id   | Delete item             |
| GET    | /api/items/stats | Dashboard statistics    |

---

## Environment Variables Reference

```
PORT            - Backend server port (default: 5000)
DB_HOST         - MySQL host (default: localhost)
DB_USER         - MySQL username
DB_PASSWORD     - MySQL password
DB_NAME         - Database name (mern_auth_db)
JWT_SECRET      - Secret key for JWT signing
JWT_EXPIRE      - JWT expiry (e.g., 7d)
EMAIL_HOST      - SMTP host
EMAIL_PORT      - SMTP port
EMAIL_USER      - SMTP email address
EMAIL_PASS      - SMTP password or app password
CLIENT_URL      - Frontend URL for CORS & email links
```

---

## Screenshots

Add your screenshots to a `screenshots/` folder:
- `login.png`
- `register.png`
- `dashboard.png`
- `crud-operations.png`
- `mysql-database.png`

---

## Security Notes

- Never commit `.env` to GitHub
- Passwords are hashed with bcryptjs (salt rounds: 10)
- All SQL queries use parameterized statements
- JWT tokens expire in 7 days by default
- Reset tokens expire in 1 hour

---

## Common Issues

**MySQL connection fails:**
- Check MySQL server is running
- Verify credentials in `.env`
- Ensure database `mern_auth_db` exists

**Email not sending:**
- Use Gmail App Password (not regular password)
- Check `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS` in `.env`

**CORS errors:**
- Make sure `CLIENT_URL` in `.env` matches your frontend URL exactly

---

## Submission

- Push to a **public** GitHub repository
- Include `database.sql`, `README.md`, `.env.example`, and screenshots
- Do **not** commit `node_modules/` or `.env`
