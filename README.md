# Student Scholarship Management System

A beginner-friendly full-stack web application for managing student profiles and discovering scholarships.

Now includes a complete Scholarship Application Module with document uploads and status tracking.

## Tech Stack

- Frontend: HTML, CSS, Vanilla JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose

## Features

- Signup and login authentication
- Password hashing with bcrypt
- Session-based authentication (without JWT)
- Profile dashboard after login
- Scholarship listing with cards
- Apply Now flow for each scholarship
- Scholarship application form with auto-filled student details
- Document upload support (Aadhaar, Student ID, Marksheet, Passport Photo)
- File upload validation (PDF/JPG/PNG, max 2MB)
- My Applications page with status badges
- Admin route to approve/reject applications
- Scholarship search by name
- Category-based scholarship filtering
- Responsive modern UI
- Validation, loading states, and logout

## Project Structure

```text
student scholarship management portal/
  client/
    index.html
    dashboard.html
    apply.html
    applications.html
    styles.css
    app.js
    dashboard.js
    apply.js
    applications.js
  server/
    app.js
    .env.example
    package.json
    config/
      db.js
    models/
      User.js
      Scholarship.js
      Application.js
    controllers/
      authController.js
      userController.js
      scholarshipController.js
      applicationController.js
    routes/
      authRoutes.js
      userRoutes.js
      scholarshipRoutes.js
      applicationRoutes.js
    middleware/
      authMiddleware.js
      errorMiddleware.js
      uploadMiddleware.js
    uploads/
    utils/
      seedScholarships.js
```

## Setup Instructions

1. Open terminal and go to server folder:

```bash
cd server
```

2. Install dependencies:

```bash
npm install
```

3. Create environment file:

- Copy `.env.example` to `.env`
- Update values:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/scholarship_management
SESSION_SECRET=your_super_secret_key_here
ADMIN_EMAIL=admin@example.com
ADMIN_SIGNUP_CODE=ADMIN123
```

4. Start MongoDB locally, or use MongoDB Atlas connection string in `MONGODB_URI`.

5. Start server:

```bash
npm start
```

6. Open browser:

- http://localhost:5000

## MongoDB Connection Notes

- Local MongoDB example:
  - `mongodb://127.0.0.1:27017/scholarship_management`
- MongoDB Atlas example:
  - `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/scholarship_management?retryWrites=true&w=majority`

## API Endpoints

- `POST /api/auth/signup`
- `POST /api/auth/admin-signup`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/user/profile`
- `GET /api/scholarships`
- `GET /api/scholarships/search?q=`
- `GET /api/scholarships/:id`
- `POST /api/applications` (multipart/form-data)
- `GET /api/applications/user`
- `PATCH /api/applications/:id/status` (admin only)

## Scholarship Application Module Notes

- Open dashboard and click Apply Now on any scholarship card.
- Application form auto-fills student name and Aadhaar from profile.
- Upload all 4 required documents:
  - Aadhaar Card
  - Student ID Card
  - Marksheet
  - Passport Size Photo
- Accepted file types: PDF, JPG, PNG.
- Max upload size per file: 2MB.
- Uploaded files are stored in `server/uploads` and served by `/uploads/...` URL.
- Track submissions in My Applications page with status badges:
  - Pending
  - Approved
  - Rejected

## Notes for BCA Final Year Project

- Clean folder structure with MVC-style backend
- Uses async/await and centralized error middleware
- Beginner-friendly and easy to extend with new modules
