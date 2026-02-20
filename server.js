const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Paths
const DATA_DIR = path.join(__dirname, 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const RESUMES_FILE = path.join(DATA_DIR, 'resumes.json');
const LOGS_FILE = path.join(DATA_DIR, 'activity_logs.json');

// Initialize data files
function initDataFiles() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(USERS_FILE)) fs.writeFileSync(USERS_FILE, JSON.stringify([]));
  if (!fs.existsSync(RESUMES_FILE)) fs.writeFileSync(RESUMES_FILE, JSON.stringify([]));
  if (!fs.existsSync(LOGS_FILE)) fs.writeFileSync(LOGS_FILE, JSON.stringify([]));
}

function readJSON(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function writeJSON(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

function logActivity(userId, action, details = {}) {
  const logs = readJSON(LOGS_FILE);
  logs.push({ id: uuidv4(), userId, action, details, timestamp: new Date().toISOString() });
  writeJSON(LOGS_FILE, logs);
}

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'client', 'dist')));
app.use(session({
  secret: 'resume-builder-secret-key-2024',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 }
}));

initDataFiles();

// Auth middleware
function requireAuth(req, res, next) {
  if (!req.session.userId) return res.status(401).json({ error: 'Unauthorized' });
  next();
}

// Routes
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'All fields required' });
    if (password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' });

    const users = readJSON(USERS_FILE);
    if (users.find(u => u.email === email)) return res.status(400).json({ error: 'Email already registered' });

    const hashedPassword = await bcrypt.hash(password, 12);
    const newUser = {
      id: uuidv4(),
      name,
      email,
      password: hashedPassword,
      avatar: null,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    writeJSON(USERS_FILE, users);
    logActivity(newUser.id, 'REGISTER', { email });

    req.session.userId = newUser.id;
    req.session.userName = newUser.name;
    res.json({ success: true, user: { id: newUser.id, name: newUser.name, email: newUser.email } });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    const users = readJSON(USERS_FILE);
    const user = users.find(u => u.email === email);
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });

    req.session.userId = user.id;
    req.session.userName = user.name;
    logActivity(user.id, 'LOGIN', { email });

    res.json({ success: true, user: { id: user.id, name: user.name, email: user.email, avatar: user.avatar } });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/logout', requireAuth, (req, res) => {
  const userId = req.session.userId;
  logActivity(userId, 'LOGOUT');
  req.session.destroy(() => res.json({ success: true }));
});

app.get('/api/me', requireAuth, (req, res) => {
  const users = readJSON(USERS_FILE);
  const user = users.find(u => u.id === req.session.userId);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ id: user.id, name: user.name, email: user.email, avatar: user.avatar });
});

app.post('/api/save-resume', requireAuth, (req, res) => {
  try {
    const { resumeData, template } = req.body;
    const resumes = readJSON(RESUMES_FILE);
    const existing = resumes.findIndex(r => r.userId === req.session.userId);

    const resumeEntry = {
      id: existing >= 0 ? resumes[existing].id : uuidv4(),
      userId: req.session.userId,
      resumeData,
      template: template || 'modern',
      updatedAt: new Date().toISOString(),
      createdAt: existing >= 0 ? resumes[existing].createdAt : new Date().toISOString()
    };

    if (existing >= 0) resumes[existing] = resumeEntry;
    else resumes.push(resumeEntry);
    writeJSON(RESUMES_FILE, resumes);
    logActivity(req.session.userId, 'SAVE_RESUME');

    res.json({ success: true, resume: resumeEntry });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/get-resume', requireAuth, (req, res) => {
  const resumes = readJSON(RESUMES_FILE);
  const resume = resumes.find(r => r.userId === req.session.userId);
  res.json({ resume: resume || null });
});

app.put('/api/update-resume', requireAuth, (req, res) => {
  try {
    const { resumeData, template } = req.body;
    const resumes = readJSON(RESUMES_FILE);
    const idx = resumes.findIndex(r => r.userId === req.session.userId);

    if (idx < 0) return res.status(404).json({ error: 'Resume not found' });

    resumes[idx].resumeData = resumeData;
    if (template) resumes[idx].template = template;
    resumes[idx].updatedAt = new Date().toISOString();
    writeJSON(RESUMES_FILE, resumes);
    logActivity(req.session.userId, 'UPDATE_RESUME');

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/upload-avatar', requireAuth, express.json({ limit: '5mb' }), (req, res) => {
  try {
    const { avatar } = req.body;
    const users = readJSON(USERS_FILE);
    const idx = users.findIndex(u => u.id === req.session.userId);
    if (idx < 0) return res.status(404).json({ error: 'User not found' });

    users[idx].avatar = avatar;
    writeJSON(USERS_FILE, users);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Serve React app for all non-API routes
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'client', 'dist', 'index.html')));

app.listen(PORT, () => console.log(`✅ Resume Builder running at http://localhost:${PORT}`));
