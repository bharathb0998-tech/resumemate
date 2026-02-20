import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiLogin, apiRegister } from '../api.js';
import './LoginPage.css';

function LoginPage() {
    const navigate = useNavigate();
    const [tab, setTab] = useState('login');
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [regName, setRegName] = useState('');
    const [regEmail, setRegEmail] = useState('');
    const [regPassword, setRegPassword] = useState('');
    const [loginAlert, setLoginAlert] = useState({ msg: '', type: 'error' });
    const [registerAlert, setRegisterAlert] = useState({ msg: '', type: 'error' });
    const [loginLoading, setLoginLoading] = useState(false);
    const [registerLoading, setRegisterLoading] = useState(false);
    const [showLoginPass, setShowLoginPass] = useState(false);
    const [showRegPass, setShowRegPass] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem('rb_user');
        if (storedUser) navigate('/dashboard');
    }, [navigate]);

    function showAlert(setter, msg, type = 'error') {
        setter({ msg, type });
        setTimeout(() => setter({ msg: '', type: 'error' }), 4000);
    }

    async function handleLogin(e) {
        e.preventDefault();
        setLoginLoading(true);
        try {
            const res = await apiLogin({ email: loginEmail, password: loginPassword });
            if (res.success) {
                localStorage.setItem('rb_user', JSON.stringify(res.user));
                navigate('/dashboard');
            } else {
                showAlert(setLoginAlert, res.error || 'Login failed');
            }
        } catch {
            showAlert(setLoginAlert, 'Connection error. Please try again.');
        }
        setLoginLoading(false);
    }

    async function handleRegister(e) {
        e.preventDefault();
        setRegisterLoading(true);
        try {
            const res = await apiRegister({ name: regName, email: regEmail, password: regPassword });
            if (res.success) {
                localStorage.setItem('rb_user', JSON.stringify(res.user));
                navigate('/dashboard');
            } else {
                showAlert(setRegisterAlert, res.error || 'Registration failed');
            }
        } catch {
            showAlert(setRegisterAlert, 'Connection error. Please try again.');
        }
        setRegisterLoading(false);
    }

    return (
        <div className="login-body">
            <div className="bg-scene">
                <div className="orb orb1"></div>
                <div className="orb orb2"></div>
                <div className="orb orb3"></div>
                <div className="grid-overlay"></div>
            </div>

            <div className="main-wrapper">
                {/* Hero */}
                <div className="hero-side">
                    <div className="logo">
                        <div className="logo-mark">✦</div>
                        <span className="logo-text">ResumeFlow</span>
                    </div>

                    <h1 className="hero-tagline">
                        Craft Your<br />
                        <span className="tagline-gradient">Perfect Story</span>
                    </h1>
                    <p className="hero-sub">
                        Build stunning, professional resumes with real-time preview, multiple templates, and one-click PDF export.
                    </p>

                    <div className="features-list">
                        <div className="feature-item">
                            <div className="feature-icon" style={{ background: 'linear-gradient(135deg,#7c5cfc,#c471f5)' }}>🎨</div>
                            <div className="feature-text">
                                <strong>3 Premium Templates</strong>
                                <span>Modern, Minimal &amp; Creative designs</span>
                            </div>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon" style={{ background: 'linear-gradient(135deg,#12c2e9,#7c5cfc)' }}>⚡</div>
                            <div className="feature-text">
                                <strong>Real-time Preview</strong>
                                <span>See changes as you type</span>
                            </div>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon" style={{ background: 'linear-gradient(135deg,#f5a623,#c471f5)' }}>📥</div>
                            <div className="feature-text">
                                <strong>PDF Export</strong>
                                <span>Download in one click</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Auth */}
                <div className="auth-side">
                    <div className="auth-card">
                        <div className="auth-tabs">
                            <button className={`tab-btn ${tab === 'login' ? 'active' : ''}`} onClick={() => setTab('login')}>Sign In</button>
                            <button className={`tab-btn ${tab === 'register' ? 'active' : ''}`} onClick={() => setTab('register')}>Create Account</button>
                        </div>

                        {/* Login Form */}
                        <div className={`auth-form ${tab === 'login' ? 'active' : ''}`}>
                            <h2 className="form-title">Welcome Back</h2>
                            <p className="form-subtitle">Sign in to continue building your career</p>
                            <div className={`alert error ${loginAlert.msg ? 'show' : ''}`}>{loginAlert.msg}</div>
                            <form onSubmit={handleLogin}>
                                <div className="field-group">
                                    <span className="field-label">Email</span>
                                    <input type="email" placeholder="you@example.com" required value={loginEmail} onChange={e => setLoginEmail(e.target.value)} />
                                    <span className="field-icon">✉</span>
                                </div>
                                <div className="field-group">
                                    <span className="field-label">Password</span>
                                    <input type={showLoginPass ? 'text' : 'password'} placeholder="••••••••" required value={loginPassword} onChange={e => setLoginPassword(e.target.value)} />
                                    <span className="field-icon" onClick={() => setShowLoginPass(!showLoginPass)} style={{ cursor: 'pointer' }}>👁</span>
                                </div>
                                <button type="submit" className="submit-btn" disabled={loginLoading}>
                                    <span className="btn-text" style={{ display: loginLoading ? 'none' : 'inline' }}>Sign In</span>
                                    <div className={`btn-spinner ${loginLoading ? 'show' : ''}`}></div>
                                </button>
                            </form>
                        </div>

                        {/* Register Form */}
                        <div className={`auth-form ${tab === 'register' ? 'active' : ''}`}>
                            <h2 className="form-title">Get Started</h2>
                            <p className="form-subtitle">Create your free account today</p>
                            <div className={`alert error ${registerAlert.msg ? 'show' : ''}`}>{registerAlert.msg}</div>
                            <form onSubmit={handleRegister}>
                                <div className="field-group">
                                    <span className="field-label">Full Name</span>
                                    <input type="text" placeholder="John Doe" required value={regName} onChange={e => setRegName(e.target.value)} />
                                    <span className="field-icon">👤</span>
                                </div>
                                <div className="field-group">
                                    <span className="field-label">Email</span>
                                    <input type="email" placeholder="you@example.com" required value={regEmail} onChange={e => setRegEmail(e.target.value)} />
                                    <span className="field-icon">✉</span>
                                </div>
                                <div className="field-group">
                                    <span className="field-label">Password</span>
                                    <input type={showRegPass ? 'text' : 'password'} placeholder="Min. 6 characters" required minLength={6} value={regPassword} onChange={e => setRegPassword(e.target.value)} />
                                    <span className="field-icon" onClick={() => setShowRegPass(!showRegPass)} style={{ cursor: 'pointer' }}>👁</span>
                                </div>
                                <button type="submit" className="submit-btn" disabled={registerLoading}>
                                    <span className="btn-text" style={{ display: registerLoading ? 'none' : 'inline' }}>Create Account</span>
                                    <div className={`btn-spinner ${registerLoading ? 'show' : ''}`}></div>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;
