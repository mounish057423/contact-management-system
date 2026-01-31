# 🎯 Step-by-Step Setup Instructions (Windows PowerShell)

## Part 1: Prerequisites Check

### Check Node.js Installation

```powershell
# Open PowerShell and run:
node --version
npm --version

# Expected output:
# v18.18.0  (or higher)
# 9.8.1     (or higher)
```

If you get "command not found", download Node.js from https://nodejs.org/

### Check/Setup MongoDB

Choose ONE:

**Option A: MongoDB Local (Recommended for beginners)**
```powershell
# Download MongoDB Community Server from:
# https://www.mongodb.com/try/download/community

# Install and start MongoDB service
# Then verify it's running:
mongod --version
# Expected: MongoDB server version v5.0.0 or higher
```

**Option B: MongoDB Cloud (Recommended for production)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up (free)
3. Create a new cluster
4. Get connection string like: `mongodb+srv://username:password@cluster.mongodb.net/contacts?retryWrites=true&w=majority`
5. Keep it safe for `.env` file

---

## Part 2: Backend Setup (15 minutes)

### Step 2.1: Navigate to Backend Folder

```powershell
# From project root
cd C:\Users\Siri\Desktop\Mounish_PROJECT\backend
```

### Step 2.2: Install Dependencies

```powershell
# Download all required packages (takes 2-3 minutes)
npm install

# You should see:
# added XXX packages, removed XXX packages in XXs
# audited XXX packages in XXs
```

### Step 2.3: Create Environment File

```powershell
# Create .env from template
copy .env.example .env

# Open .env in Notepad
notepad .env
```

Edit the file:

**If using LOCAL MongoDB:**
```
MONGODB_URI=mongodb://localhost:27017/contacts
PORT=5000
NODE_ENV=development
LOG_LEVEL=info
```

**If using CLOUD MongoDB:**
```
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/contacts?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
LOG_LEVEL=info
```

Save file (Ctrl+S)

### Step 2.4: Seed Database

```powershell
# Create 15 sample contacts (one-time setup)
npm run seed

# Expected output:
# ℹ️  [INFO] Connected to MongoDB
# ✅ Successfully seeded 15 sample contacts
# ℹ️  [INFO] Database connection closed
```

If you get error about duplicate key, that's fine—it means seeding already ran. You can run it again to reset:

```powershell
# In MongoDB Compass or command line:
# db.contacts.deleteMany({})
# Then: npm run seed
```

### Step 2.5: Start Backend Server

```powershell
# Start development server (keeps running)
npm run dev

# Expected output:
# ✅ MongoDB connected successfully
# 🚀 Server running on http://localhost:5000
# 📝 API docs: http://localhost:5000/api
# 🏥 Health check: http://localhost:5000/api/health
```

✅ **KEEP THIS TERMINAL OPEN** — Backend is now running!

---

## Part 3: Frontend Setup (10 minutes)

### Step 3.1: Open NEW PowerShell Window

You need a second terminal window (don't close the first one!)

```powershell
# Keep backend terminal open, open new terminal
# Navigate to frontend:
cd C:\Users\Siri\Desktop\Mounish_PROJECT\frontend
```

### Step 3.2: Install Dependencies

```powershell
# Download all frontend packages
npm install

# Expected output similar to Part 2.2
```

### Step 3.3: Create Environment File

```powershell
# Create .env from template
copy .env.example .env

# Open to verify (should already be correct)
notepad .env

# Should contain:
# VITE_API_BASE_URL=http://localhost:5000/api
```

### Step 3.4: Start Frontend Server

```powershell
# Start frontend development server
npm run dev

# Expected output:
# ➜  Local:   http://localhost:5173/
# ➜  press h to show help
# Browser should open automatically
```

---

## Part 4: Verify Everything Works

### Step 4.1: Check in Browser

1. Browser should open to http://localhost:5173
2. You should see "Contact Management System" title
3. Should see 15 sample contacts in a grid
4. Each contact shows: Name, Email, Phone, Company, Tags

### Step 4.2: Test Search

1. Type "tech" in search box
2. Contacts should filter to show only ones with "tech"
3. Clear search (X button)
4. All contacts should reappear

### Step 4.3: Test Create Contact

1. Click "Add Contact" button (top right)
2. Fill in form:
   - Name: "Test Person"
   - Email: "test@example.com"
   - Phone: "1234567890"
   - Company: "Test Company" (optional)
3. Click "Create Contact"
4. Should return to list and see new contact

### Step 4.4: Test Edit Contact

1. Click any contact card
2. Modal popup appears with full details
3. Click "Edit" button
4. Form appears with contact data
5. Change something (e.g., phone number)
6. Click "Update Contact"
7. Return to list and verify update

### Step 4.5: Test Delete Contact

1. Click on a contact
2. Click "Delete" button
3. Confirm deletion
4. Contact should disappear from list

### Step 4.6: Test Pagination

1. If you see "Page 1 of 2" at bottom
2. Click "Next" button
3. Should show next 10 contacts
4. Click page "2"
5. Same contacts appear

---

## Part 5: Run Tests (Optional)

### Run Backend Tests

```powershell
# In backend terminal (or new terminal in backend folder)
npm run test

# Expected output:
# PASS  __tests__/validation.test.js
# PASS  __tests__/contacts.test.js
# Tests: 12 passed
```

### Run API Tests with cURL

```powershell
# Test 1: Get all contacts
curl http://localhost:5000/api/contacts

# Test 2: Create contact
curl -X POST http://localhost:5000/api/contacts `
  -H "Content-Type: application/json" `
  -d '{
    "name":"Jane Doe",
    "email":"jane@example.com",
    "phone":"9876543210"
  }'

# Test 3: Search
curl "http://localhost:5000/api/contacts?search=john"
```

---

## Part 6: Stopping the Application

### When You're Done

```powershell
# In backend terminal: Press Ctrl+C
# In frontend terminal: Press Ctrl+C
```

---

## Part 7: Starting Again Later

### To run again next time:

```powershell
# Terminal 1 - Backend
cd C:\Users\Siri\Desktop\Mounish_PROJECT\backend
npm run dev

# Terminal 2 - Frontend (in new window)
cd C:\Users\Siri\Desktop\Mounish_PROJECT\frontend
npm run dev
```

No need to re-seed or reinstall — MongoDB data persists!

---

## Troubleshooting Checklist

| Problem | Solution |
|---------|----------|
| "npm: command not found" | Restart PowerShell after installing Node.js |
| "Cannot connect to MongoDB" | Check MONGODB_URI in backend/.env |
| "Port 5000 already in use" | Kill process: `Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess \| Stop-Process` |
| "Module not found" | Run `npm install` in that folder |
| Frontend shows "API connection failed" | Check backend is running and backend/.env is correct |
| Search not working | Clear browser cache (Ctrl+Shift+Delete) |
| Contact not saving | Check browser console (F12) for errors |

---

## Browser DevTools (Debugging)

Press **F12** to open DevTools:

**Console Tab:**
- Shows errors and logs
- Type `localStorage` to see stored data

**Network Tab:**
- Click "Preserve log"
- Perform action (create/search)
- See HTTP requests and responses

**Application Tab:**
- View localStorage
- View IndexedDB
- View cookies

---

## File Locations Reference

```
C:\Users\Siri\Desktop\Mounish_PROJECT\
├── backend/
│   └── .env ← Edit MONGODB_URI here
├── frontend/
│   └── .env ← Should have VITE_API_BASE_URL
└── README.md ← Full documentation
```

---

## Terminal Commands Quick Reference

```powershell
# Navigate to folder
cd path/to/folder

# List files in current folder
ls

# Go back one folder
cd ..

# Go to Desktop
cd $HOME\Desktop

# Install dependencies
npm install

# Start development
npm run dev

# Run tests
npm run test

# Stop running server
Ctrl + C

# Seed database
npm run seed

# Build for production
npm run build
```

---

## What If You Need Help?

1. **Check error message** — Read it carefully, it usually says what's wrong
2. **Check README.md** — Has comprehensive documentation
3. **Check terminal output** — Look at logs in PowerShell
4. **Check browser console** — Press F12, look at Console tab
5. **Restart services** — Stop (Ctrl+C) and start again
6. **Google the error** — Paste error message into Google

---

## Next Steps After Setup Works

1. **Push to GitHub** — Follow GIT_SETUP.md
2. **Learn the code** — Read comments in files
3. **Make changes** — Edit components and see live changes
4. **Add features** — Modify code following existing patterns
5. **Deploy** — Follow production deployment guide in README

---

**You're all set! 🎉 Happy Contact Managing!**

---

*Last updated: January 31, 2026*
