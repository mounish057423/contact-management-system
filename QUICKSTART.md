# Quick Start Guide — Contact Management System

## For Complete Beginners

This guide will walk you through running the Contact Management System on your computer.

---

## ✅ Prerequisites (Install First)

1. **Node.js & npm** — Download from https://nodejs.org/ (v16+)
   - Check: Open PowerShell, type `node --version` and `npm --version`

2. **MongoDB** — Choose ONE option:
   - **Option A (Easy):** MongoDB Atlas Cloud — https://www.mongodb.com/cloud/atlas (free tier)
   - **Option B (Local):** Download from https://www.mongodb.com/try/download/community

3. **Docker (Optional)** — For containerized setup: https://www.docker.com/products/docker-desktop

---

## 🚀 SETUP METHOD 1: LOCAL (Recommended for Beginners)

### Step 1: Open PowerShell and Navigate to Project

```powershell
cd C:\Users\Siri\Desktop\Mounish_PROJECT
```

### Step 2: Start Backend (Terminal 1)

```powershell
# Move to backend folder
cd backend

# Install dependencies (downloads required packages — takes 1-2 minutes)
npm install

# Create .env file from template
copy .env.example .env

# Edit .env — Open in Notepad and change MONGODB_URI
# If using LOCAL MongoDB:
#   MONGODB_URI=mongodb://localhost:27017/contacts
# If using MongoDB Atlas (Cloud):
#   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/contacts?retryWrites=true&w=majority

# Seed database with 15 sample contacts (run ONCE)
npm run seed

# Start backend development server
npm run dev
# You should see: "✅ Server running on http://localhost:5000"
# KEEP THIS TERMINAL OPEN
```

### Step 3: Start Frontend (Terminal 2)

Open a NEW PowerShell window:

```powershell
# Navigate to frontend folder (from project root)
cd C:\Users\Siri\Desktop\Mounish_PROJECT\frontend

# Install dependencies
npm install

# Create .env file (copy from template)
copy .env.example .env

# Start frontend development server
npm run dev
# You should see: "➜ Local: http://localhost:5173/"
# Browser should open automatically
```

### Step 4: Use the Application

Visit **http://localhost:5173** in your browser. You should see 15 sample contacts loaded.

---

## 🐳 SETUP METHOD 2: DOCKER (One Command)

If you have Docker installed:

```powershell
# From project root
cd C:\Users\Siri\Desktop\Mounish_PROJECT

# Start all services (frontend, backend, MongoDB)
docker-compose up

# Wait for "contact-management-frontend" to show "Port: 5173"
# Then visit http://localhost:5173

# To seed database (in a NEW PowerShell window):
docker exec contact-management-backend npm run seed
```

---

## 📋 What Each Script Does

### Backend Scripts
```bash
npm run dev      # Start with auto-reload (development)
npm run seed     # Add 15 sample contacts to database
npm run test     # Run unit tests
npm run lint     # Check code style
npm start        # Start without auto-reload (production)
```

### Frontend Scripts
```bash
npm run dev      # Start with hot reload (development)
npm run build    # Create production build
npm run preview  # Test production build locally
npm run lint     # Check code style
```

---

## 🧪 Testing the API

### Option A: Use Frontend UI
- Click "Add Contact" to create
- Click any contact card to view details
- Use search bar to find contacts
- Click delete button (trash icon) to remove

### Option B: Use cURL Commands

Open PowerShell and try:

```powershell
# Get all contacts
curl http://localhost:5000/api/contacts

# Create a new contact
curl -X POST http://localhost:5000/api/contacts `
  -H "Content-Type: application/json" `
  -d '{
    "name":"Test User",
    "email":"test@example.com",
    "phone":"1234567890"
  }'

# Search for contacts
curl "http://localhost:5000/api/contacts?search=john"
```

---

## ❌ Common Issues & Fixes

### "Cannot connect to MongoDB"
**Fix:** 
1. Check MongoDB is running (if using local, open MongoDB Compass)
2. Update MONGODB_URI in backend/.env with correct connection string

### "API connection failed" in browser
**Fix:**
1. Ensure backend is running on port 5000
2. Check frontend/.env has VITE_API_BASE_URL=http://localhost:5000/api

### "Port 5000 is already in use"
**Fix:**
```powershell
# Find and kill process on port 5000
$Process = Get-Process | Where-Object { $_.Id -eq (Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue).OwningProcess }
Stop-Process -Id $Process.Id -Force
```

### "npm: The term 'npm' is not recognized"
**Fix:** Restart PowerShell or restart your computer after installing Node.js

---

## 📁 Where Is Everything?

- **Frontend code:** `frontend/src/`
- **Backend code:** `backend/src/`
- **Sample data:** `backend/seeds/seedContacts.js`
- **Tests:** `backend/__tests__/`
- **API config:** `backend/.env` and `frontend/.env`

---

## 🎓 How to Modify (Examples)

### Add a new field to Contact
1. Edit `backend/src/models/Contact.js` — add field to schema
2. Edit `frontend/src/components/ContactForm.jsx` — add input to form
3. Restart both servers

### Change page size (contacts per page)
- Edit `backend/src/controllers/contactController.js` — change `limit = 10` to `limit = 20`
- Edit `frontend/src/pages/HomePage.jsx` — change `10` in getContacts call

### Change colors/styling
- Edit `frontend/src/index.css` or use Tailwind classes in .jsx files

---

## 📞 Support

- **MongoDB Help:** https://docs.mongodb.com/
- **React Help:** https://react.dev/
- **Express Help:** https://expressjs.com/
- **Error messages:** Check browser console (F12) and terminal output

---

## ✅ Checklist — You're Ready When:

- [ ] Node.js installed (check: `node --version`)
- [ ] MongoDB running or MongoDB Atlas account created
- [ ] Backend running on port 5000 with "✅ Server running" message
- [ ] Frontend running on port 5173 and browser is open
- [ ] You can see 15 sample contacts in the browser
- [ ] You can create a new contact and see it appear
- [ ] You can search and find contacts
- [ ] You can delete a contact

---

**Good luck! 🚀 If you get stuck, read the errors in the terminal carefully — they usually tell you exactly what's wrong.**
