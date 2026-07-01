# 🔐 Secure Login System

A **production-ready authentication system** built with strong security practices to protect user accounts from modern threats.

---

## 🚀 Features

* 🔑 **Secure Authentication**

  * Argon2id password hashing (with salt & cost tuning)
  * Strong password policy enforcement

* 🛡️ **Security Protections**

  * SQL Injection prevention (Prisma ORM)
  * XSS protection
  * CSRF protection
  * Secure session management (HTTP-only cookies)

* 🚫 **Brute Force Protection**

  * Rate limiting (5 attempts/minute)
  * Account lockout mechanism

* 🔐 **Session Management**

  * Secure cookies (`httpOnly`, `secure`, `sameSite`)
  * Session expiration & regeneration
  * Logout with session invalidation

* 🔄 **Password Reset**

  * Token-based reset (secure & time-limited)

* 📱 **Optional 2FA**

  * TOTP (Google Authenticator compatible)
  * Backup recovery codes

---

## 🧱 Tech Stack

* **Backend:** Node.js + Express
* **Database:** PostgreSQL
* **ORM:** Prisma
* **Authentication:** Session-based
* **Security Libraries:**

  * Argon2
  * Helmet
  * csurf
  * express-rate-limit
  * Zod

---

## 📂 Project Structure

```
secure-login-system/
│── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── utils/
│   │   ├── config/
│   │   ├── app.js
│   │   └── server.js
│   ├── prisma/
│   ├── .env
│   └── package.json
│
│── frontend/
│   ├── login.html
│   ├── register.html
│   └── dashboard.html
```

---

## ⚙️ Setup & Installation

### 1️⃣ Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/secure-login-system.git
cd secure-login-system/backend
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Setup environment variables

Create `.env` file:

```
DATABASE_URL="postgresql://user:password@localhost:5432/securedb"
SESSION_SECRET="your_secret_key"
NODE_ENV="production"
```

---

### 4️⃣ Setup database

```bash
npx prisma migrate dev
```

---

### 5️⃣ Run the server

```bash
node src/server.js
```

Server will run on:

```
http://localhost:5000
```

---

## 🔐 Security Highlights

* **Argon2id hashing**

  * Memory cost: 64MB
  * Time cost: 3 iterations
* **CSRF protection enabled**
* **Secure cookies & sessions**
* **Rate limiting implemented**
* **No plaintext password storage**

---

## ⚠️ Important Notes

* ❌ Do NOT commit `.env` file
* ❌ Do NOT expose secrets
* ✅ Always use HTTPS in production

---

## 📌 Future Improvements

* Email verification system
* OAuth login (Google, GitHub)
* Full frontend (React)
* Docker deployment

---

## 👨‍💻 Author

Developed as a secure authentication system following **OWASP best practices**.

---
