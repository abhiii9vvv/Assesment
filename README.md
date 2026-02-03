# Internshala Backend Assignment

## ✅ Features
- User registration & login with JWT auth and bcrypt hashing
- Role-based access (user vs admin)
- CRUD APIs for tasks (secondary entity)
- API versioning: `/api/v1`
- Validation, error handling, rate limiting
- Swagger API docs at `/api-docs`
- MongoDB schema with Mongoose
- Basic frontend UI (Vanilla JS)
- Scalability note included

---

## 📁 Project Structure
```
backend/
  src/
    config/
    controllers/
    docs/
    middleware/
    models/
    routes/
frontend/
  index.html
  app.js
  styles.css
```

---

## ⚙️ Backend Setup
1. Install dependencies
```
cd backend
npm install
```

2. Create `.env`
```
cp .env.example .env
```
Update `MONGODB_URI` and `JWT_SECRET`.
If you want to create admin users, set `ADMIN_REGISTRATION_KEY` and provide it in the register payload (`adminKey`).

3. Run server
```
npm run dev
```

Server runs on `http://localhost:5000`.

---

## 📖 API Docs (Swagger)
Visit:
```
http://localhost:5000/api-docs
```

---

## ✅ Frontend UI
Open [frontend/index.html](frontend/index.html) directly in a browser.
- Register/Login
- Token stored in localStorage
- View `/me`
- Create and manage tasks

---

## 📌 Database Schema (MongoDB)
**User**
- `name` (String)
- `email` (String, unique)
- `password` (String, hashed)
- `role` (user/admin)

**Task**
- `title` (String)
- `description` (String)
- `status` (todo/in-progress/done)
- `owner` (User reference)

---

## 🧪 Postman Collection
Import the collection from:
- [docs/postman_collection.json](docs/postman_collection.json)

---

## 🔐 Security Notes
- JWT stored client-side for demo (localStorage)
- Password hashing with bcrypt
- Input validation using express-validator
- Rate limiting on API
- Helmet for secure HTTP headers

---

## 📈 Scalability Note
This codebase uses a modular folder structure. Scaling options:
- Split services into microservices (Auth, Tasks)
- Add Redis caching for frequent reads
- Introduce queue-based workers for heavy jobs
- Horizontal scaling behind load balancer
- Use centralized logging (ELK, OpenTelemetry)

---

## ✅ Deliverables Checklist
- Backend API with auth + CRUD ✅
- Swagger docs ✅
- Basic frontend UI ✅
- DB schema ✅
- Scalability note ✅

