# 📇 Contact Management System

A full stack web application for managing contacts securely. This system allows users to sign up, log in, and perform CRUD operations on their personal contact data.

## 🚀 Tech Stack

### Frontend
- **React.js** – Component-based UI development
- **CSS** – Styling the UI

### Backend
- **Node.js** with **Express.js** – RESTful API
- **bcryptjs** – Password hashing for authentication

### Database
- **PostgreSQL** – Hosted on [Render](https://render.com)
  - Stores user accounts (login/signup)
  - Stores user-created contacts

### DevOps / Deployment
- **Docker** – Containerizes the entire app
- **Render** – Hosts the PostgreSQL database


## 🧰 Features

### 🔐 Authentication
- Sign up and login with hashed passwords

### 📋 Contact Management
- Create, Read, Update, Delete contacts

### 🔒 Security
- Hashed passwords with `bcryptjs`
- Protected routes for authorized access only

