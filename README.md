Here is a **clean, copy-paste-ready README.md** **only for the Backend** of your Role-Based Auth project.

---

# **🚀 Role-Based Authentication Backend (Node.js + Express + MongoDB)**

This is the backend for the **Role-Based Authentication System** built using **Node.js, Express, MongoDB, JWT**, and **bcrypt**.
It includes authentication, role-based access control, CRUD operations, and protected routes.

---

## **📁 Project Structure**

```
backend/
│── src/
│   ├── models/
│   ├── routes/
│   └── server.js
│── .env
│── package.json
│── README.md
```

---

## **⚙️ Tech Stack**

* **Node.js**
* **Express.js**
* **MongoDB + Mongoose**
* **JWT Authentication**
* **bcryptjs**
* **Render (Deployment)**

---

## **📦 Installation & Setup (Local)**

### **1️⃣ Clone the repo**

```sh
git clone https://github.com/your-username/your-backend-repo.git
cd backend
```

### **2️⃣ Install dependencies**

```sh
npm install
```

### **3️⃣ Create `.env` file**

Create a `.env` file in the root:

```
MONGODB_URI=your-mongodb-url-here
JWT_SECRET=your-secret-key
PORT=4000
```

> **Never push `.env` to GitHub.**
> This project already contains `.gitignore`, so `.env` is safe.

### **4️⃣ Start the server**

```sh
npm start
```

OR using nodemon:

```sh
npm run dev
```

Server runs at:

```
http://localhost:4000
```

---

## **🛠 API Endpoints**

### **Auth Routes**

| Method | Endpoint         | Description                     |
| ------ | ---------------- | ------------------------------- |
| POST   | `/auth/register` | Register new user               |
| POST   | `/auth/login`    | Login user and return JWT token |

### **User Routes**

| Method | Endpoint    | Role       | Description                |
| ------ | ----------- | ---------- | -------------------------- |
| GET    | `/auth/me` | User/Admin | Get logged-in user details |

---

## **🔐 Middleware Used**

* **authMiddleware** – verifies JWT token
* **roleMiddleware** – checks if user is Admin/User
* **errorHandler** – handles global errors

---

## **🌐 Deployment (Render)**

Backend is deployed at:

👉 **[https://rolebasedauthbackend.onrender.com](https://rolebasedauthbackend.onrender.com)**

### To deploy updates:

```sh
git add .
git commit -m "update backend"
git push origin main
```

Render automatically redeploys.

---

## **🚨 Common Issues**

### **1. CORS error**

Update CORS in `server.js`:

```js
app.use(cors({ origin: "*" }));
```

### **2. MongoDB connection error**

Check:

* wrong MongoDB URI
* IP not whitelisted (for Atlas)
* `.env` not loaded

---
