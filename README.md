# 💼 JobPortal – MERN Stack Application

**JobPortal** is a full-stack job portal application built using the MERN stack. It connects job seekers with recruiters through a platform where users can explore job opportunities, manage job postings, and handle applications.

The project focuses on secure authentication, RESTful APIs, database management, and a responsive user interface.

## LiveLink:-https://job-portal-cxrh.vercel.app

## 🚀 Features

### 👤 User Authentication
- User registration and login.
- Secure password hashing using Bcrypt.
- JWT-based authentication.
- Protected routes and API access.

### 💼 Job Management
- Create and manage job postings.
- Update existing job details.
- Delete job postings.
- Browse available job opportunities.

### 📄 Application Management
- Apply for available jobs.
- Manage job applications.
- Handle application-related information.

### 🔐 Security
- JWT token verification.
- Authentication middleware.
- Secure environment variable configuration.
- Password encryption using Bcrypt.

## 🛠️ Tech Stack

| Frontend | Backend |
|---|---|
| React.js | Node.js |
| Vite | Express.js |
| JavaScript | REST API |
| CSS / Bootstrap | MongoDB |
| Axios | Mongoose |

**Additional Technologies**
- JWT – Authentication
- Bcrypt – Password Hashing
- Cloudinary – Image/File Storage
- Multer – File Upload Handling
- dotenv – Environment Variables
- Git & GitHub – Version Control

## 📁 Project Structure

```text
JobPortal/
│
├── Backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/mohinkhan16/JobPortal.git

cd JobPortal
```

### 2. Backend Setup

```bash
cd Backend

npm install
```

Create a `.env` file inside the Backend folder.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd Frontend

npm install
```

Create a `.env` file if your frontend uses an API base URL:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

### 4. Open Application

Visit:

```text
http://localhost:5173
```

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection URL |
| JWT_SECRET | JWT authentication secret |
| CLOUDINARY_CLOUD_NAME | Cloudinary cloud name |
| CLOUDINARY_API_KEY | Cloudinary API key |
| CLOUDINARY_API_SECRET | Cloudinary API secret |
| VITE_API_URL | Frontend API base URL |

## 🔒 Security Notes

- Never upload `.env` files to GitHub.
- Keep API keys and database credentials private.
- Use strong JWT secrets.
- Validate user input on the backend.

## 👨‍💻 Developer

**Mohin Pathan**

- GitHub: [@mohinkhan16](https://github.com/mohinkhan16)
- LinkedIn: [Mohin Pathan](https://linkedin.com/in/mohinkhan16)
-Render-Live-link:https://jobportal-2-0gsk.onrender.com
---

⭐ If you find this project useful, consider giving it a star!

**Built with ❤️ using the MERN Stack.**
