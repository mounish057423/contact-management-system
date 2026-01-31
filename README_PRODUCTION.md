# 📋 Contact Management System

A modern, full-stack contact management application with a **React** frontend and **Node.js/Express** backend, using **MongoDB** for persistent storage.

## ✨ Features

- ✅ **CRUD Operations**: Create, Read, Update, Delete contacts
- ✅ **Advanced Search**: Find contacts by name, email, company, or tags
- ✅ **Pagination**: Display 10 contacts per page with navigation
- ✅ **Responsive Design**: Works on mobile, tablet, and desktop
- ✅ **Form Validation**: Client-side and server-side validation
- ✅ **Duplicate Prevention**: Prevents duplicate email entries
- ✅ **Modern UI**: Beautiful interface with Tailwind CSS

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18, Vite, Tailwind CSS | Modern UI framework |
| **Backend** | Node.js, Express.js | RESTful API server |
| **Database** | MongoDB, Mongoose | Document database |
| **DevOps** | Docker, Docker Compose | Container orchestration |

---

## 📋 Prerequisites

- Node.js v16+ and npm v7+
- MongoDB v4.4+ (local or MongoDB Atlas)
- Git (optional, for version control)

---

## 🚀 Quick Start

### 1. Backend Setup

```bash
cd backend
npm install
copy .env.example .env
# Edit .env with your MongoDB URI
npm run seed     # Load sample data
npm run dev      # Start server on port 5000
```

### 2. Frontend Setup

```bash
cd frontend
npm install
copy .env.example .env
npm run dev      # Start dev server on port 5173
```

Open your browser to **http://localhost:5173**

---

## 📚 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/contacts` | Get all contacts (paginated) |
| GET | `/api/contacts/:id` | Get single contact |
| POST | `/api/contacts` | Create new contact |
| PUT | `/api/contacts/:id` | Update contact |
| DELETE | `/api/contacts/:id` | Delete contact |
| GET | `/api/health` | Health check |

### Example: Create Contact
```bash
curl -X POST http://localhost:5000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "5551234567",
    "company": "Tech Corp",
    "tags": ["important"],
    "notes": "VIP client"
  }'
```

---

## 📂 Project Structure

```
contact-management-system/
├── backend/
│   ├── src/
│   │   ├── server.js                 # Express app
│   │   ├── config/database.js        # MongoDB connection
│   │   ├── models/Contact.js         # Data model
│   │   ├── controllers/contactController.js
│   │   ├── routes/contacts.js
│   │   ├── middleware/validation.js
│   │   └── middleware/errorHandler.js
│   ├── __tests__/                    # Unit tests
│   ├── seeds/seedContacts.js         # Sample data
│   ├── package.json
│   ├── .env.example
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api/client.js             # API calls
│   │   ├── components/
│   │   ├── pages/
│   │   └── index.css
│   ├── package.json
│   ├── .env.example
│   ├── vite.config.js
│   └── Dockerfile
│
├── docker-compose.yml
└── README.md
```

---

## 🧪 Testing

```bash
cd backend
npm test          # Run unit tests
npm run seed      # Seed database with sample data
npm run build     # Build for production
```

---

## 🐳 Docker Setup

```bash
docker-compose up --build
```

---

## 📝 Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/contacts
PORT=5000
NODE_ENV=development
LOG_LEVEL=info
```

### Frontend (.env)
```
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## ✅ Validation Rules

- **Name**: Required, text
- **Email**: Required, unique, valid email format
- **Phone**: Required, minimum 10 digits
- **Company**: Optional
- **Tags**: Optional, comma-separated
- **Notes**: Optional

---

## 📊 Database Schema

```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  phone: String (required),
  company: String,
  tags: [String],
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🚀 Production Build

### Backend
```bash
cd backend
npm run build
```

### Frontend
```bash
cd frontend
npm run build
# Upload dist/ folder to hosting
```

---

## 📞 Support

For issues:
1. Check existing documentation
2. Review API response errors
3. Check browser console for frontend errors
4. Check backend terminal for server errors

---

## 📄 License

MIT License - Free to use for personal and commercial projects.

---

**Status**: ✅ Production Ready
**Version**: 1.0.0
**Last Updated**: January 31, 2026
