# Contact Management System

A modern, full-stack contact management application with a React frontend and Node.js/Express backend, using MongoDB for persistent storage.

## 📋 Tech Stack Justification

**Frontend: React + Vite + Tailwind CSS**
- React provides component-based UI architecture with excellent state management and reusability.
- Vite offers lightning-fast dev environment and optimized production builds with minimal config.
- Tailwind CSS ensures responsive, accessible design without writing custom CSS.

**Backend: Node.js + Express + MongoDB + Mongoose**
- Node.js with Express is lightweight, scalable, and perfect for RESTful APIs.
- MongoDB with Mongoose provides flexible schema validation and efficient document queries for contact records.
- This stack is industry-standard, well-documented, and suitable for rapid development.

**Optional: Docker + Docker Compose**
- Containerization ensures consistent environment across development and production.
- Docker Compose simplifies multi-service orchestration (frontend, backend, MongoDB).

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16+) and **npm** (v7+)
- **MongoDB** (local or cloud, e.g., MongoDB Atlas)
- **Docker** and **Docker Compose** (optional, for containerized setup)

### Option A: Local Setup (Recommended for Beginners)

#### 1. Clone and Setup

```bash
# Clone the repo (replace YOUR_REPO with actual URL)
git clone https://github.com/YOUR_USERNAME/contact-management-system.git
cd contact-management-system
```

#### 2. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install backend dependencies (downloads required packages)
npm install

# Create .env file with database configuration
copy .env.example .env

# Edit .env in a text editor and set MONGODB_URI (e.g., mongodb://localhost:27017/contacts)
```

**Important:** Edit `.env` and set `MONGODB_URI` to your MongoDB connection string:
- **Local MongoDB:** `mongodb://localhost:27017/contacts`
- **MongoDB Atlas (Cloud):** `mongodb+srv://username:password@cluster.mongodb.net/contacts?retryWrites=true&w=majority`

```bash
# Seed database with 15 sample contacts (run once)
npm run seed

# Start backend development server (runs on http://localhost:5000)
npm run dev
```

Keep the backend terminal open. In a new terminal tab:

#### 3. Frontend Setup

```bash
# Navigate to frontend folder (from project root)
cd frontend

# Install frontend dependencies
npm install

# Create .env file with API configuration
copy .env.example .env

# Start frontend dev server (runs on http://localhost:5173)
npm run dev
```

Open http://localhost:5173 in your browser. You should see the Contact Management System with 15 sample contacts.

---

### Option B: Docker Setup (One Command)

```bash
# From project root, ensure .env files are configured
# Then:
docker-compose up

# First-time setup: seed the database in another terminal:
docker exec contact-management-backend npm run seed
```

Docker will start:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000
- **MongoDB:** Internal service (port 27017)

---

## 📖 Features

### ✅ Contact Operations
- **View All Contacts:** List with pagination (10 per page)
- **Search:** Real-time search by name, email, company, or tags (server-side, case-insensitive)
- **Add Contact:** Form with validation for required fields (name, email, phone)
- **View Details:** Click any contact to see full information
- **Edit Contact:** Update any field; email must remain unique
- **Delete Contact:** Remove contact permanently

### ✅ Data Fields
- **Required:** Name, Email (validated), Phone
- **Optional:** Company, Tags (comma-separated), Notes

### ✅ Responsive Design
- Mobile-friendly layout (tested on 320px and up)
- Touch-friendly buttons and inputs
- Adaptive grid and font sizes

### ✅ Validation & Error Handling
- Email format validation (RFC-like pattern)
- Phone number basic validation (10+ digits)
- Duplicate email prevention
- User-friendly error messages
- Loading states during API calls

---

## 🛠️ API Endpoints

All endpoints return JSON. Base URL: `http://localhost:5000/api`

### Contacts

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/contacts` | List all contacts (query params: `page`, `limit`, `search`) |
| `POST` | `/contacts` | Create new contact |
| `GET` | `/contacts/:id` | Get single contact by ID |
| `PUT` | `/contacts/:id` | Update contact |
| `DELETE` | `/contacts/:id` | Delete contact |

### Request/Response Examples

#### GET /contacts (List with search)
```bash
# Get first 10 contacts
curl http://localhost:5000/api/contacts

# Search for "john" (searches name, email, company, tags)
curl "http://localhost:5000/api/contacts?search=john"

# Get second page (10 results per page)
curl "http://localhost:5000/api/contacts?page=2"
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1234567890",
      "company": "Tech Corp",
      "tags": ["important", "client"],
      "notes": "VIP customer",
      "createdAt": "2025-12-01T10:00:00Z",
      "updatedAt": "2025-12-01T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 15,
    "pages": 2
  }
}
```

#### POST /contacts (Create)
```bash
curl -X POST http://localhost:5000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "phone": "9876543210",
    "company": "Finance Inc",
    "tags": ["finance", "audit"],
    "notes": "Quarterly review contact"
  }'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "phone": "9876543210",
    "company": "Finance Inc",
    "tags": ["finance", "audit"],
    "notes": "Quarterly review contact",
    "createdAt": "2025-12-01T11:30:00Z",
    "updatedAt": "2025-12-01T11:30:00Z"
  }
}
```

#### GET /contacts/:id (View single)
```bash
curl http://localhost:5000/api/contacts/507f1f77bcf86cd799439011
```

#### PUT /contacts/:id (Update)
```bash
curl -X PUT http://localhost:5000/api/contacts/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe Updated",
    "phone": "+9999999999"
  }'
```

#### DELETE /contacts/:id (Delete)
```bash
curl -X DELETE http://localhost:5000/api/contacts/507f1f77bcf86cd799439011
```

**Response:**
```json
{
  "success": true,
  "message": "Contact deleted successfully"
}
```

---

## 🧪 Testing

### Run Backend Unit Tests
```bash
cd backend
npm run test
```

Tests cover:
- Contact creation with validation
- Search filtering
- Error handling for invalid inputs
- Duplicate email prevention

### Manual API Testing (cURL Examples)

```bash
# 1. Create a test contact
curl -X POST http://localhost:5000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","phone":"1234567890"}'

# 2. List all contacts
curl http://localhost:5000/api/contacts

# 3. Search for contacts
curl "http://localhost:5000/api/contacts?search=test"

# 4. Get contact details (replace ID with actual)
curl http://localhost:5000/api/contacts/[CONTACT_ID]

# 5. Update a contact
curl -X PUT http://localhost:5000/api/contacts/[CONTACT_ID] \
  -H "Content-Type: application/json" \
  -d '{"phone":"9999999999"}'

# 6. Delete a contact
curl -X DELETE http://localhost:5000/api/contacts/[CONTACT_ID]
```

---

## 📦 npm Scripts

### Backend

```bash
npm run dev      # Start development server with auto-reload (nodemon)
npm run seed     # Populate database with 15 sample contacts
npm run test     # Run Jest unit tests
npm run lint     # Check code style with ESLint
npm start        # Start production server (no auto-reload)
```

### Frontend

```bash
npm run dev      # Start Vite dev server with hot reload
npm run build    # Create optimized production build
npm run preview  # Preview production build locally
npm run lint     # Check code style with ESLint
```

---

## 🌱 Seeding Sample Data

The backend includes a seed script that populates the database with 15 realistic sample contacts.

### Run Seed (Local)
```bash
cd backend
npm run seed
```

### Run Seed (Docker)
```bash
docker exec contact-management-backend npm run seed
```

The seed script creates contacts with:
- Realistic names, emails, phone numbers
- Diverse companies (Tech Corp, Finance Inc, Healthcare Solutions, etc.)
- Tags (e.g., "important", "client", "vendor", "prospect")
- Sample notes and metadata

**Note:** Seed script checks for duplicates and skips if contacts exist.

---

## 📁 Project Structure

### Backend `/backend`
- `src/server.js` — Express app entry point, middleware setup
- `src/config/database.js` — MongoDB connection and initialization
- `src/models/Contact.js` — Mongoose schema with validation
- `src/controllers/contactController.js` — Business logic for CRUD and search
- `src/routes/contacts.js` — Route definitions (GET, POST, PUT, DELETE)
- `src/middleware/validation.js` — Request validation middleware
- `src/middleware/errorHandler.js` — Global error handling
- `seeds/seedContacts.js` — Sample data insertion script
- `__tests__/` — Jest test files for routes and controllers

### Frontend `/frontend`
- `src/main.jsx` — React app entry point
- `src/App.jsx` — Main component, routing, and layout
- `src/pages/HomePage.jsx` — Contacts list with search
- `src/pages/EditContactPage.jsx` — Add/edit form page
- `src/components/ContactList.jsx` — Paginated contacts display
- `src/components/ContactForm.jsx` — Reusable form (create/edit)
- `src/components/ContactView.jsx` — Single contact detail view (modal)
- `src/components/SearchBar.jsx` — Search input with debouncing
- `src/components/Navbar.jsx` — Top navigation
- `src/api/client.js` — API service (all HTTP calls)
- `src/index.css` — Tailwind styles and custom CSS

---

## 🔐 Environment Variables

### Backend `.env`

```
MONGODB_URI=mongodb://localhost:27017/contacts
NODE_ENV=development
PORT=5000
LOG_LEVEL=info
```

### Frontend `.env`

```
VITE_API_BASE_URL=http://localhost:5000/api
```

**⚠️ Important:** Never commit `.env` files. Use `.env.example` as template.

---

## 🐳 Docker Deployment

### Build Images
```bash
# From project root
docker-compose build
```

### Run Services
```bash
docker-compose up
```

### Seed Database (First Time)
```bash
docker exec contact-management-backend npm run seed
```

### Stop Services
```bash
docker-compose down
```

### View Logs
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
```

---

## 📊 Database Schema

**Contact Collection:**
```javascript
{
  _id: ObjectId,
  name: String (required, non-empty),
  email: String (required, unique, validated),
  phone: String (required, basic validation),
  company: String (optional),
  tags: [String] (optional array),
  notes: String (optional),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

---

## 🎨 UI/UX Features

- **Responsive Grid Layout:** Adapts from 1 column (mobile) to 3 columns (desktop)
- **Search Debouncing:** 300ms delay to avoid excessive API calls
- **Pagination:** 10 contacts per page with prev/next navigation
- **Loading States:** Spinner while fetching data
- **Empty States:** Friendly message when no contacts found
- **Form Validation:** Real-time error messages for email and phone
- **Keyboard Navigation:** Tab-accessible form inputs
- **Accessible Colors:** Sufficient contrast for WCAG AA compliance
- **Touch-Friendly:** Buttons and inputs sized for mobile (min 44px tap target)

---

## ✅ Acceptance Criteria Checklist

- [x] **Create, Read, Update, Delete Contacts** — All CRUD operations implemented
- [x] **Search Across Fields** — Name, email, company, tags (server-side, case-insensitive)
- [x] **Responsive UI** — Mobile and desktop layouts
- [x] **Form Validation** — Email format, phone digits, required fields
- [x] **REST API** — All endpoints return JSON with proper status codes
- [x] **Data Model** — Required fields (name, email, phone), optional (company, tags, notes)
- [x] **Unique Email** — Database-level unique index + duplicate check
- [x] **Seed Data** — 15 sample contacts via npm script
- [x] **Environment Config** — `.env.example` files provided
- [x] **Docker Support** — `docker-compose.yml` for full stack
- [x] **Testing** — Jest unit tests for backend routes
- [x] **Linting** — ESLint configured for both frontend and backend
- [x] **Documentation** — Comprehensive README with setup, API, and test examples

---

## 🚨 Troubleshooting

### Backend fails to start
- **Issue:** "Cannot connect to MongoDB"
- **Fix:** Ensure MongoDB is running and `MONGODB_URI` in `.env` is correct
  ```bash
  # Check MongoDB is running (local)
  mongod --version
  # Start MongoDB service (Windows)
  net start MongoDB
  ```

### Frontend shows "API connection failed"
- **Issue:** Frontend cannot reach backend
- **Fix:** Ensure backend is running on port 5000 and `VITE_API_BASE_URL` in frontend `.env` is set to `http://localhost:5000/api`

### Seed script fails
- **Issue:** "Duplicate key error" or "ECONNREFUSED"
- **Fix:** 
  1. Verify MongoDB is running
  2. Drop existing contacts collection: `db.contacts.deleteMany({})`
  3. Re-run seed: `npm run seed`

### Port already in use
- **Issue:** "EADDRINUSE: address already in use :::5000"
- **Fix:** Kill process on port 5000:
  ```bash
  # On Windows PowerShell:
  Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process
  ```

---

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB/Mongoose Documentation](https://mongoosejs.com/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Jest Testing Documentation](https://jestjs.io/)

---

## 📝 License

This project is provided as-is for educational purposes.

---

**Happy Contact Managing! 🎉**

*Last updated: January 31, 2026*
