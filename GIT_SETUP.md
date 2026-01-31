# Git Setup & Initial Commits

## Initialize Git Repository

Run these commands from the project root (`C:\Users\Siri\Desktop\Mounish_PROJECT`):

```powershell
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "feat: Initialize Contact Management System project structure"

# View commit history
git log --oneline
```

---

## Suggested Commit Sequence

After initialization, you can simulate the development history with these commits:

```powershell
# Commit 1: Backend server setup
git add backend/package.json backend/src/server.js backend/src/config/database.js
git commit -m "feat(backend): Set up Express server with MongoDB connection"

# Commit 2: Contact model and validation
git add backend/src/models/Contact.js backend/src/middleware/validation.js
git commit -m "feat(backend): Implement Contact model with validation and unique email constraint"

# Commit 3: API controllers
git add backend/src/controllers/contactController.js
git commit -m "feat(backend): Create contact controller with CRUD and search endpoints"

# Commit 4: API routes and error handling
git add backend/src/routes/contacts.js backend/src/middleware/errorHandler.js
git commit -m "feat(backend): Add API routes and global error handling middleware"

# Commit 5: Database seeding
git add backend/seeds/seedContacts.js
git commit -m "feat(backend): Create seed script with 15 realistic sample contacts"

# Commit 6: Backend tests
git add backend/__tests__/
git commit -m "test(backend): Add Jest unit tests for validation and controllers"

# Commit 7: Backend config
git add backend/.env.example backend/.eslintrc.json backend/jest.config.js
git commit -m "chore(backend): Add environment template, linting, and test configuration"

# Commit 8: Frontend scaffolding
git add frontend/package.json frontend/vite.config.js frontend/index.html frontend/tailwind.config.js
git commit -m "feat(frontend): Set up React + Vite with Tailwind CSS and PostCSS"

# Commit 9: Frontend API client
git add frontend/src/api/client.js
git commit -m "feat(frontend): Create API service layer with axios interceptors"

# Commit 10: Frontend components
git add frontend/src/components/
git commit -m "feat(frontend): Implement ContactList, ContactForm, and ContactView components"

# Commit 11: Frontend pages and routing
git add frontend/src/pages/ frontend/src/App.jsx frontend/src/main.jsx
git commit -m "feat(frontend): Build HomePage and EditContactPage with routing"

# Commit 12: Frontend styling and accessibility
git add frontend/src/index.css frontend/.eslintrc.json
git commit -m "style(frontend): Add Tailwind styles, global CSS, and ESLint configuration"

# Commit 13: Docker setup
git add docker-compose.yml backend/Dockerfile frontend/Dockerfile
git commit -m "ci(docker): Create Dockerfile and docker-compose.yml for containerized deployment"

# Commit 14: Documentation
git add README.md IMPLEMENTATION.md QUICKSTART.md
git commit -m "docs: Add comprehensive README, implementation checklist, and quick start guide"

# Commit 15: Git ignore
git add .gitignore
git commit -m "chore: Add .gitignore for Node dependencies and environment files"
```

---

## Push to GitHub

### If you don't have a GitHub account:
1. Go to https://github.com/signup
2. Create free account
3. Create new repository (name: `contact-management-system`)
4. Keep it public
5. Do NOT initialize with README (you already have one)

### Then push:

```powershell
# Add remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/contact-management-system.git

# Verify remote was added
git remote -v

# Rename default branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

---

## Verify Setup

```powershell
# Check git status
git status

# View commit log
git log --oneline --graph

# Check remote
git remote -v
```

Expected output:
```
origin  https://github.com/YOUR_USERNAME/contact-management-system.git (fetch)
origin  https://github.com/YOUR_USERNAME/contact-management-system.git (push)
```

---

## Continuous Development

After initial setup, normal workflow:

```powershell
# Make changes to files...

# Check what changed
git status

# Add specific file
git add path/to/file

# Or add all changes
git add .

# Commit with descriptive message
git commit -m "feat: description of what changed"

# Push to GitHub
git push origin main
```

---

## Commit Message Format

Good commit messages follow this pattern:

```
<type>(<scope>): <subject>

<optional body>

<optional footer>
```

**Types:**
- `feat` — New feature
- `fix` — Bug fix
- `docs` — Documentation
- `style` — Formatting/styling
- `test` — Tests
- `chore` — Configuration/dependencies
- `ci` — CI/CD
- `refactor` — Code refactoring

**Examples:**
```
feat(backend): Add email uniqueness validation
fix(frontend): Correct pagination button styling
docs: Update README with API endpoints
test(backend): Add integration tests for search
chore: Update dependencies to latest versions
```

---

## What to Commit

**DO commit:**
- ✅ All source code (.js, .jsx, .json files)
- ✅ Configuration files (package.json, config files)
- ✅ Documentation (README.md, guides)
- ✅ .env.example (template, NOT .env)

**DON'T commit:**
- ❌ `node_modules/` folder (goes in .gitignore)
- ❌ `.env` file with secrets (goes in .gitignore)
- ❌ `dist/` or `build/` folders (goes in .gitignore)
- ❌ `.DS_Store` or OS files (goes in .gitignore)

---

## Useful Git Commands

```powershell
# View commit history
git log --oneline -10

# See detailed changes
git diff

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1

# Create a branch for new feature
git checkout -b feature/new-feature-name

# Switch back to main
git checkout main

# Merge feature branch to main
git merge feature/new-feature-name

# Delete branch
git branch -d feature/new-feature-name
```

---

**Your repository is now ready for GitHub! 🎉**
