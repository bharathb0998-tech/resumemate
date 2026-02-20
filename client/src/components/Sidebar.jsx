import React from 'react';

const SECTIONS = [
    { key: 'personal', icon: '👤', label: 'Personal' },
    { key: 'education', icon: '🎓', label: 'Education' },
    { key: 'experience', icon: '💼', label: 'Experience' },
    { key: 'skills', icon: '⚡', label: 'Skills' },
    { key: 'projects', icon: '🚀', label: 'Projects', badge: 'PRO' },
];

function Sidebar({ activeSection, onSectionChange, userName, userPhoto, onSave, onExport, onLogout, isOpen, onClose }) {
    const initials = (userName || 'U').split(' ').map(c => c[0]).join('').toUpperCase().slice(0, 2);

    return (
        <>
            <div className={`sb-ov ${isOpen ? 'show' : ''}`} onClick={onClose}></div>
            <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
                <div className="sb-logo">
                    <div className="sb-mark">✦</div>
                    <span className="sb-brand">ResumeFlow</span>
                </div>
                <div className="sb-grp">
                    <div className="sb-lbl">Builder</div>
                    {SECTIONS.map(s => (
                        <div key={s.key} className={`ni ${activeSection === s.key ? 'active' : ''}`} data-s={s.key} onClick={() => onSectionChange(s.key)}>
                            <span className="ni-ic">{s.icon}</span>{s.label}
                            {s.badge && <span style={{ marginLeft: 'auto', fontSize: '8px', padding: '2px 6px', background: 'linear-gradient(135deg,var(--ac),var(--ac2))', borderRadius: '100px', color: '#fff' }}>{s.badge}</span>}
                        </div>
                    ))}
                </div>
                <div className="sb-grp">
                    <div className="sb-lbl">Actions</div>
                    <div className="ni" onClick={onSave}><span className="ni-ic">💾</span>Save Resume</div>
                    <div className="ni" onClick={onExport}><span className="ni-ic">📥</span>Export PDF</div>
                </div>
                <div className="sb-foot">
                    <div className="ucard">
                        <div className="uav">
                            {userPhoto ? <img src={userPhoto} alt="" /> : initials}
                        </div>
                        <div>
                            <div className="uname">{userName || '—'}</div>
                            <div className="urole">Resume Builder</div>
                        </div>
                    </div>
                    <button className="btn-lo" onClick={onLogout}>🚪 Sign Out</button>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;
