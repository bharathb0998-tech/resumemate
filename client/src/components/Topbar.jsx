import React from 'react';

function Topbar({ autoSaveStatus, autoSaveText, dark, onToggleTheme, onSave, onExport, onOpenSidebar }) {
    return (
        <div className="topbar">
            <button className="ham" onClick={onOpenSidebar}>☰</button>
            <span className="pg-title">Resume Builder</span>
            <div className="tb-acts">
                <div className={`as-pill ${autoSaveStatus}`}>
                    <div className="as-dot"></div>
                    <span>{autoSaveText}</span>
                </div>
                <button className="theme-btn" onClick={onToggleTheme} title="Theme">
                    {dark ? '🌙' : '☀️'}
                </button>
                <button className="btn btn-g" onClick={onSave}>💾 Save</button>
                <button className="btn btn-p" onClick={onExport}>📥 Export PDF</button>
            </div>
        </div>
    );
}

export default Topbar;
