# 🧪 Complete Testing Guide - Contact Management System

## Overview
This guide provides comprehensive test cases to verify that the Contact Management System is working correctly, including all CRUD operations (Create, Read, Update, Delete).

---

## ✅ Pre-Test Checklist

Before running tests, ensure:
- [ ] MongoDB is running (`mongod` process active)
- [ ] Backend server is running on `http://localhost:5000`
- [ ] Frontend is running on `http://localhost:5173`
- [ ] 15 sample contacts are seeded in the database

**To start servers:**
```powershell
# Terminal 1 - Backend
cd C:\Users\Siri\Desktop\Mounish_PROJECT\backend
npm run dev

# Terminal 2 - Frontend
cd C:\Users\Siri\Desktop\Mounish_PROJECT\frontend
npm run dev
```

---

## 📋 Test Categories

### 1. CREATE CONTACT TESTS

#### Test 1.1: Create Contact with All Fields
**Endpoint:** `POST /api/contacts`
**Data:**
```json
{
  "name": "Sarah Johnson",
  "email": "sarah.johnson@example.com",
  "phone": "5551234567",
  "company": "Tech Innovations Inc",
  "tags": ["important", "client"],
  "notes": "New enterprise client"
}
```
**Expected Result:** 
- Status Code: `201 Created`
- Contact appears in database
- All fields saved correctly

**How to Test in Browser:**
```javascript
// Open browser console (F12) and run:
fetch('http://localhost:5000/api/contacts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    phone: "5551234567",
    company: "Tech Innovations Inc",
    tags: ["important", "client"],
    notes: "New enterprise client"
  })
}).then(r => r.json()).then(d => console.log(d));
```

#### Test 1.2: Reject Duplicate Email
**Endpoint:** `POST /api/contacts`
**Data:**
```json
{
  "name": "Different Person",
  "email": "sarah.johnson@example.com",
  "phone": "9999999999"
}
```
**Expected Result:**
- Status Code: `409 Conflict`
- Error message: "A contact with this email already exists"
- Contact NOT created

#### Test 1.3: Trim Whitespace
**Endpoint:** `POST /api/contacts`
**Data:**
```json
{
  "name": "  John Doe  ",
  "email": "  john@example.com  ",
  "phone": "  5551234567  ",
  "company": "  Tech Corp  "
}
```
**Expected Result:**
- Contact saved with trimmed fields
- No leading/trailing spaces

#### Test 1.4: Lowercase Email
**Endpoint:** `POST /api/contacts`
**Data:**
```json
{
  "name": "Test User",
  "email": "TEST@EXAMPLE.COM",
  "phone": "5551234567"
}
```
**Expected Result:**
- Email saved as `test@example.com` (lowercase)

---

### 2. READ CONTACTS TESTS

#### Test 2.1: Get All Contacts with Pagination
**Endpoint:** `GET /api/contacts`
**Expected Result:**
- Status Code: `200 OK`
- Response includes:
  - `data`: Array of contact objects
  - `pagination`: { page, limit, total, pages }
  - `success`: true

**Browser Console:**
```javascript
fetch('http://localhost:5000/api/contacts')
  .then(r => r.json())
  .then(d => console.log(d));
```

#### Test 2.2: Get Contacts with Custom Pagination
**Endpoint:** `GET /api/contacts?page=2&limit=5`
**Expected Result:**
- Second page of contacts
- 5 items per page
- Correct pagination info

#### Test 2.3: Search Contacts - by Name
**Endpoint:** `GET /api/contacts?search=john`
**Expected Result:**
- Only contacts with "john" in name returned
- Case-insensitive search

**Browser Console:**
```javascript
fetch('http://localhost:5000/api/contacts?search=john')
  .then(r => r.json())
  .then(d => console.log(d));
```

#### Test 2.4: Search Contacts - by Email
**Endpoint:** `GET /api/contacts?search=tech@example.com`
**Expected Result:**
- Only contacts matching email returned

#### Test 2.5: Search Contacts - by Company
**Endpoint:** `GET /api/contacts?search=tech`
**Expected Result:**
- Contacts with "tech" in company name
- Partial matches included

#### Test 2.6: Search Contacts - by Tags
**Endpoint:** `GET /api/contacts?search=important`
**Expected Result:**
- Contacts tagged with "important"

#### Test 2.7: Get Single Contact by ID
**Endpoint:** `GET /api/contacts/{id}`
**Expected Result:**
- Status Code: `200 OK`
- Single contact object returned
- All contact fields present

**To Get ID:**
1. Go to `http://localhost:5173`
2. Click on a contact card
3. Copy ID from browser console or URL

#### Test 2.8: Get Non-Existent Contact
**Endpoint:** `GET /api/contacts/999999999999`
**Expected Result:**
- Status Code: `404 Not Found`
- Error message: "Contact not found"

---

### 3. ⭐ UPDATE CONTACT TESTS (CRITICAL)

#### Test 3.1: Update Single Field (Name)
**Endpoint:** `PUT /api/contacts/{id}`
**Data:**
```json
{
  "name": "Updated Name"
}
```
**Expected Result:**
- Status Code: `200 OK`
- Name updated
- Other fields unchanged
- Save successful

**Browser Console:**
```javascript
const contactId = "PASTE_ACTUAL_ID_HERE";
fetch(`http://localhost:5000/api/contacts/${contactId}`, {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: "Updated Name" })
}).then(r => r.json()).then(d => console.log(d));
```

#### ✅ Test 3.2: Update Email
**Endpoint:** `PUT /api/contacts/{id}`
**Data:**
```json
{
  "email": "newemail@example.com"
}
```
**Expected Result:**
- Email updated
- Verification: Reload contact or check in UI

#### ✅ Test 3.3: Update Phone
**Endpoint:** `PUT /api/contacts/{id}`
**Data:**
```json
{
  "phone": "5559876543"
}
```
**Expected Result:**
- Phone updated

#### ✅ Test 3.4: Update Company
**Endpoint:** `PUT /api/contacts/{id}`
**Data:**
```json
{
  "company": "New Company Inc"
}
```
**Expected Result:**
- Company updated

#### ✅ Test 3.5: Update Tags
**Endpoint:** `PUT /api/contacts/{id}`
**Data:**
```json
{
  "tags": ["updated", "tag", "array"]
}
```
**Expected Result:**
- Tags array updated
- Old tags replaced

#### ✅ Test 3.6: Update Notes
**Endpoint:** `PUT /api/contacts/{id}`
**Data:**
```json
{
  "notes": "Updated notes text"
}
```
**Expected Result:**
- Notes updated

#### ✅ Test 3.7: Update Multiple Fields at Once
**Endpoint:** `PUT /api/contacts/{id}`
**Data:**
```json
{
  "name": "Complete Update",
  "phone": "5558888888",
  "company": "Updated Company",
  "notes": "Multiple fields updated"
}
```
**Expected Result:**
- All fields updated
- Status Code: `200 OK`

#### ✅ Test 3.8: Update with Trim Whitespace
**Endpoint:** `PUT /api/contacts/{id}`
**Data:**
```json
{
  "name": "  Trimmed Name  ",
  "company": "  Trimmed Company  "
}
```
**Expected Result:**
- Fields trimmed (no leading/trailing spaces)

#### ✅ Test 3.9: Update Email to Lowercase
**Endpoint:** `PUT /api/contacts/{id}`
**Data:**
```json
{
  "email": "UPPERCASE@EXAMPLE.COM"
}
```
**Expected Result:**
- Email saved as lowercase: `uppercase@example.com`

#### ⚠️ Test 3.10: Reject Duplicate Email on Update
**Endpoint:** `PUT /api/contacts/{id}`
**Data:**
```json
{
  "email": "existing@example.com"
}
```
**Expected Result:**
- Status Code: `409 Conflict`
- Error message: "A contact with this email already exists"
- Original email unchanged

#### ✅ Test 3.11: Allow Same Email on Update
**Endpoint:** `PUT /api/contacts/{id}`
**Data:**
```json
{
  "name": "New Name",
  "email": "current@example.com"
}
```
**Expected Result:**
- Status Code: `200 OK`
- Update successful (same email allowed)

#### ❌ Test 3.12: Update Non-Existent Contact
**Endpoint:** `PUT /api/contacts/999999999999`
**Data:**
```json
{
  "name": "Should Fail"
}
```
**Expected Result:**
- Status Code: `404 Not Found`
- Error message: "Contact not found"

---

### 4. DELETE CONTACT TESTS

#### Test 4.1: Delete Existing Contact
**Endpoint:** `DELETE /api/contacts/{id}`
**Expected Result:**
- Status Code: `200 OK`
- Message: "Contact deleted successfully"
- Contact removed from database

**Browser Console:**
```javascript
const contactId = "PASTE_ACTUAL_ID_HERE";
fetch(`http://localhost:5000/api/contacts/${contactId}`, {
  method: 'DELETE'
}).then(r => r.json()).then(d => console.log(d));
```

#### Test 4.2: Verify Deleted Contact (404)
**Endpoint:** `GET /api/contacts/{id}`
**Expected Result:**
- Status Code: `404 Not Found`
- Contact no longer exists

#### Test 4.3: Delete Non-Existent Contact
**Endpoint:** `DELETE /api/contacts/999999999999`
**Expected Result:**
- Status Code: `404 Not Found`
- Error message: "Contact not found"

---

### 5. FRONTEND UI TESTS

#### Test 5.1: Display All Contacts
**Step 1:** Open `http://localhost:5173`
**Expected:** 15+ sample contacts displayed in grid

#### Test 5.2: Create Contact via UI
**Steps:**
1. Click "Add Contact" button
2. Fill in form fields
3. Click "Save"
**Expected:** 
- Contact appears in list
- Success message shown
- Form cleared

#### Test 5.3: Search via UI
**Steps:**
1. Type in search box
2. Wait for results
**Expected:**
- List filtered by search term
- Real-time updates

#### Test 5.4: Edit Contact via UI
**Steps:**
1. Click on contact card
2. Click "Edit" button
3. Update fields
4. Click "Save"
**Expected:**
- Contact updated in list
- Changes persisted

#### Test 5.5: Delete Contact via UI
**Steps:**
1. Click on contact card
2. Click "Delete" button
3. Confirm deletion
**Expected:**
- Contact removed from list
- No longer found in search

#### Test 5.6: Pagination
**Steps:**
1. Scroll to bottom
2. Click page numbers
**Expected:**
- Different contacts displayed per page
- Correct page info shown

---

## 🔧 How to Run Automated Tests

### Option 1: Jest Unit Tests
```powershell
cd C:\Users\Siri\Desktop\Mounish_PROJECT\backend
npm test
```

### Option 2: Integration Tests (Against Live API)
```powershell
cd C:\Users\Siri\Desktop\Mounish_PROJECT\backend
node integration-tests.js
```

### Option 3: Manual cURL Commands
```bash
# Create Contact
curl -X POST http://localhost:5000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","phone":"1234567890"}'

# Get All Contacts
curl http://localhost:5000/api/contacts

# Update Contact
curl -X PUT http://localhost:5000/api/contacts/{ID} \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated"}'

# Delete Contact
curl -X DELETE http://localhost:5000/api/contacts/{ID}
```

---

## ✅ Final Checklist

After running all tests, verify:
- [ ] Create: ✓ New contacts added to database
- [ ] Read: ✓ Contacts displayed with pagination
- [ ] Update: ✓ Contact changes saved correctly
- [ ] Delete: ✓ Contacts removed from database
- [ ] Search: ✓ Works by name, email, company, tags
- [ ] Validation: ✓ Prevents invalid data
- [ ] UI: ✓ All features work in browser
- [ ] Email Uniqueness: ✓ Duplicates rejected
- [ ] Whitespace Trimming: ✓ Fields cleaned
- [ ] Pagination: ✓ Works correctly

---

## 📊 Test Results Summary Template

| Test # | Test Name | Expected | Actual | Status | Notes |
|--------|-----------|----------|--------|--------|-------|
| 1.1 | Create with all fields | 201 | ??? | ⚫ | |
| 1.2 | Reject duplicate email | 409 | ??? | ⚫ | |
| 2.1 | Get all contacts | 200 | ??? | ⚫ | |
| 3.1 | Update name | 200 | ??? | ⚫ | **CRITICAL** |
| 3.2 | Update email | 200 | ??? | ⚫ | **CRITICAL** |
| 3.10 | Reject duplicate email update | 409 | ??? | ⚫ | **CRITICAL** |
| 4.1 | Delete contact | 200 | ??? | ⚫ | |

**Status:** ⚫ = Not Tested, 🟡 = In Progress, 🟢 = Passed, 🔴 = Failed

---

## 🆘 Troubleshooting

### Backend not responding
```powershell
# Check if backend is running
Get-Process node

# Restart backend
cd C:\Users\Siri\Desktop\Mounish_PROJECT\backend
npm run dev
```

### MongoDB connection error
```powershell
# Check if MongoDB is running
Get-Process mongod

# Start MongoDB
mongod
```

### Update not working
1. Check that backend is using PUT method (not POST)
2. Verify contact ID exists
3. Check browser network tab for errors
4. Look at backend console for error messages

### Duplicate email error when updating to same email
- This is expected behavior in some systems
- Check that the API allows updating to the same email (it should)

---

## 📝 Notes

- All tests should be run in the order provided
- Use actual contact IDs from your database
- Timestamps will vary, focus on functionality
- Search is case-insensitive
- Email is case-insensitive but stored lowercase

---

**Last Updated:** January 31, 2026
**System:** Contact Management System v1.0
**Status:** Ready for Testing ✅
