# ✦ ResumeFlow — Premium Resume Builder

A full-stack, production-ready Resume Builder with authentication, real-time preview, 3 templates, and PDF export.

## 🚀 Quick Start

```bash
# 1. Navigate to the project
cd resume-builder

# 2. Install dependencies
npm install

# 3. Start the server
npm start

# 4. Open in browser
http://localhost:3000
```

## 📁 Project Structure

```
resume-builder/
├── public/
│   ├── index.html        ← Login / Register page (Glassmorphism UI)
│   └── dashboard.html    ← Main Resume Builder + Preview + PDF Export
├── data/
│   ├── users.json        ← User accounts (bcrypt hashed passwords)
│   ├── resumes.json      ← Saved resume data per user
│   └── activity_logs.json ← User activity audit trail
├── server.js             ← Express backend + REST API
├── package.json
└── README.md
```

## 🔐 Authentication

- **Register**: Create account → password bcrypt-hashed (12 rounds) → stored in `data/users.json`
- **Login**: Verify credentials → session established
- **Sessions**: `express-session` with 24hr expiry
- **Logout**: Session destroyed + local storage cleared

## 📄 Resume Builder Features

| Feature | Status |
|---------|--------|
| Personal Details (name, title, email, phone, LinkedIn, address) | ✅ |
| Profile Photo Upload | ✅ |
| Multiple Education Entries | ✅ |
| Multiple Work Experience Entries | ✅ |
| Skills with Drag-and-Drop ordering | ✅ |
| Certifications | ✅ |
| Projects (Pro Feature) | ✅ |
| Real-time Preview | ✅ |
| Auto-save (2.5s debounce) | ✅ |
| PDF Export | ✅ |

## 🎨 Templates

1. **Modern** — Dark header, two-column layout, purple accent
2. **Minimal** — Clean typography, horizontal labels, monochrome
3. **Creative** — Dark sidebar, gradient accents, badge dates

## 🌐 API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/register` | Create account |
| POST | `/api/login` | Authenticate |
| POST | `/api/logout` | End session |
| GET | `/api/me` | Get current user |
| POST | `/api/save-resume` | Save resume data |
| GET | `/api/get-resume` | Load resume data |
| PUT | `/api/update-resume` | Update resume |
| POST | `/api/upload-avatar` | Save profile photo |

## 💻 Tech Stack

- **Frontend**: HTML5, CSS3 (Glassmorphism), Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Auth**: bcryptjs, express-session
- **Storage**: JSON files (users.json, resumes.json)
- **PDF**: html2pdf.js (CDN)
- **IDs**: uuid v4

## 🎯 UI Highlights

- Glassmorphism design with `backdrop-filter: blur()`
- Animated gradient orb background
- Floating label form inputs
- Smooth section transitions
- Dark/Light theme toggle
- Mobile-responsive with hamburger menu
- Auto-save indicator badge
- Drag-and-drop skill reordering
- One-click PDF export with loading modal

## 🔒 Security

- Passwords hashed with bcrypt (12 salt rounds)
- Session-based authentication
- Server-side route protection
- Input validation
- 10MB request limit for file uploads
- 5MB avatar size limit with client-side validation

## 📱 Responsive Breakpoints

- Desktop (1200px+): Full two-panel layout (form + preview)
- Tablet (768–1200px): Form only (preview hidden)
- Mobile (<768px): Sidebar hidden by default (hamburger menu)
