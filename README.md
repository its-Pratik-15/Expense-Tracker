# Expense Tracker

A comprehensive MERN stack expense tracking application that helps users manage their personal finances through income and expense tracking, budgeting, and analytics.

## 🚀 Features

- **Secure Authentication**: JWT-based authentication with access and refresh tokens
- **Transaction Management**: Add, edit, delete income and expense transactions
- **Budget Management**: Set monthly budgets and receive alerts
- **Financial Analytics**: Visual charts and insights into spending patterns
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Updates**: Live data synchronization across the application

## 🛠️ Tech Stack

### Frontend
- **React 18** with JavaScript (ES6+)
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **Redux Toolkit** for state management
- **React Router** for navigation
- **React Hook Form** with Zod validation

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Zod** for input validation

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas)

## 🚀 Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/its-Pratik-15/Expense-Tracker.git
cd expense-tracker
```

### 2. Install dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. Environment Setup

Copy the example environment file and configure your settings:

```bash
cp .env.example backend/.env.development
```

### 4. Start the application

```bash
# Start backend server (from backend directory)
cd backend
npm run dev

# Start frontend development server (from frontend directory)
cd frontend
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/health

## 📄 License

This project is licensed under the MIT License.

---

**Built with ❤️ using the MERN stack**