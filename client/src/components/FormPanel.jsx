import React, { useRef, useCallback } from 'react';

const SECTIONS = [
    { key: 'personal', label: 'Personal' },
    { key: 'education', label: 'Education' },
    { key: 'experience', label: 'Experience' },
    { key: 'skills', label: 'Skills' },
    { key: 'projects', label: 'Projects' },
];

function FormPanel({ activeSection, onSectionChange, data, onUpdate, onAddEntry, onDeleteEntry, onPhotoChange, onAddSkill, onDeleteSkill, onReorderSkills, skillInput, onSkillInputChange }) {
    const fileRef = useRef(null);

    const upd = useCallback((section, id, field, value) => {
        onUpdate(section, id, field, value);
    }, [onUpdate]);

    const personal = data.personal;

    return (
        <div className="fp" id="fp">
            <div className="sec-nav">
                {SECTIONS.map(s => (
                    <button key={s.key} className={`stab ${activeSection === s.key ? 'active' : ''}`} data-s={s.key} onClick={() => onSectionChange(s.key)}>
                        {s.label}
                    </button>
                ))}
            </div>

            {/* PERSONAL */}
            <div className={`fsec ${activeSection === 'personal' ? 'on' : ''}`}>
                <div className="sh">
                    <div className="sh-ic" style={{ background: 'linear-gradient(135deg,#7c5cfc,#c471f5)' }}>👤</div>
                    <span className="sh-tt">Personal Details</span>
                </div>
                <div className="ph-row">
                    <div className="av-box">
                        {personal.photo ? <img src={personal.photo} alt="" /> : '?'}
                    </div>
                    <div className="up-info">
                        <h4>Profile Photo</h4>
                        <p>JPG / PNG · max 2 MB</p>
                        <input type="file" ref={fileRef} accept="image/*" onChange={onPhotoChange} />
                        <label className="up-lbl" onClick={() => fileRef.current && fileRef.current.click()}>📷 Choose Photo</label>
                    </div>
                </div>
                <div className="fr">
                    <div className="fw"><label>Full Name *</label><input value={personal.name} placeholder="Jane Smith" onChange={e => onUpdate('personal', null, 'name', e.target.value)} /></div>
                    <div className="fw"><label>Job Title</label><input value={personal.title} placeholder="Software Engineer" onChange={e => onUpdate('personal', null, 'title', e.target.value)} /></div>
                </div>
                <div className="fr">
                    <div className="fw"><label>Email *</label><input value={personal.email} placeholder="jane@email.com" onChange={e => onUpdate('personal', null, 'email', e.target.value)} /></div>
                    <div className="fw"><label>Phone</label><input value={personal.phone} placeholder="+1 555 000 0000" onChange={e => onUpdate('personal', null, 'phone', e.target.value)} /></div>
                </div>
                <div className="fr">
                    <div className="fw"><label>LinkedIn</label><input value={personal.linkedin} placeholder="linkedin.com/in/…" onChange={e => onUpdate('personal', null, 'linkedin', e.target.value)} /></div>
                    <div className="fw"><label>Website</label><input value={personal.website} placeholder="github.com/…" onChange={e => onUpdate('personal', null, 'website', e.target.value)} /></div>
                </div>
                <div className="fr full">
                    <div className="fw"><label>Address</label><input value={personal.address} placeholder="San Francisco, CA" onChange={e => onUpdate('personal', null, 'address', e.target.value)} /></div>
                </div>
                <div className="fr full">
                    <div className="fw"><label>Summary</label><textarea value={personal.summary} placeholder="Short professional bio…" onChange={e => onUpdate('personal', null, 'summary', e.target.value)} /></div>
                </div>
            </div>

            {/* EDUCATION */}
            <div className={`fsec ${activeSection === 'education' ? 'on' : ''}`}>
                <div className="sh">
                    <div className="sh-ic" style={{ background: 'linear-gradient(135deg,#12c2e9,#7c5cfc)' }}>🎓</div>
                    <span className="sh-tt">Education</span>
                </div>
                {data.education.map((e, i) => (
                    <div key={e.id} className="ec">
                        <div className="eh">
                            <span className="et">Education {i + 1}</span>
                            <button className="rm" onClick={() => onDeleteEntry('education', e.id)}>✕</button>
                        </div>
                        <div className="fr">
                            <div className="fw"><label>Degree *</label><input value={e.degree} placeholder="B.Sc Computer Science" onChange={ev => upd('education', e.id, 'degree', ev.target.value)} /></div>
                            <div className="fw"><label>Field</label><input value={e.field} placeholder="Computer Science" onChange={ev => upd('education', e.id, 'field', ev.target.value)} /></div>
                        </div>
                        <div className="fr full"><div className="fw"><label>School *</label><input value={e.school} placeholder="MIT" onChange={ev => upd('education', e.id, 'school', ev.target.value)} /></div></div>
                        <div className="fr">
                            <div className="fw"><label>Start Year</label><input value={e.startYear} placeholder="2018" onChange={ev => upd('education', e.id, 'startYear', ev.target.value)} /></div>
                            <div className="fw"><label>End Year</label><input value={e.endYear} placeholder="2022" onChange={ev => upd('education', e.id, 'endYear', ev.target.value)} /></div>
                        </div>
                    </div>
                ))}
                <button className="add-btn" onClick={() => onAddEntry('education')}>＋ Add Education</button>
            </div>

            {/* EXPERIENCE */}
            <div className={`fsec ${activeSection === 'experience' ? 'on' : ''}`}>
                <div className="sh">
                    <div className="sh-ic" style={{ background: 'linear-gradient(135deg,#f5a623,#c471f5)' }}>💼</div>
                    <span className="sh-tt">Work Experience</span>
                </div>
                {data.experience.map((e, i) => (
                    <div key={e.id} className="ec">
                        <div className="eh">
                            <span className="et">Experience {i + 1}</span>
                            <button className="rm" onClick={() => onDeleteEntry('experience', e.id)}>✕</button>
                        </div>
                        <div className="fr">
                            <div className="fw"><label>Job Title *</label><input value={e.role} placeholder="Senior Developer" onChange={ev => upd('experience', e.id, 'role', ev.target.value)} /></div>
                            <div className="fw"><label>Company *</label><input value={e.company} placeholder="Google" onChange={ev => upd('experience', e.id, 'company', ev.target.value)} /></div>
                        </div>
                        <div className="fr">
                            <div className="fw"><label>Start Date</label><input value={e.startDate} placeholder="Jan 2020" onChange={ev => upd('experience', e.id, 'startDate', ev.target.value)} /></div>
                            <div className="fw"><label>End Date</label><input value={e.endDate} placeholder="Present" onChange={ev => upd('experience', e.id, 'endDate', ev.target.value)} /></div>
                        </div>
                        <div className="fr full"><div className="fw"><label>Description</label><textarea value={e.description} placeholder="Key responsibilities…" onChange={ev => upd('experience', e.id, 'description', ev.target.value)} /></div></div>
                    </div>
                ))}
                <button className="add-btn" onClick={() => onAddEntry('experience')}>＋ Add Experience</button>
            </div>

            {/* SKILLS */}
            <div className={`fsec ${activeSection === 'skills' ? 'on' : ''}`}>
                <div className="sh">
                    <div className="sh-ic" style={{ background: 'linear-gradient(135deg,#5bffb0,#12c2e9)' }}>⚡</div>
                    <span className="sh-tt">Skills &amp; Certifications</span>
                </div>
                <div className="fw" style={{ marginBottom: '10px' }}><label>Skills <span style={{ fontSize: '9px', color: 'var(--tx3)' }}>(drag to reorder)</span></label></div>
                <div className="sk-box">
                    {data.skills.map((s, i) => (
                        <div key={i} className="chip" draggable
                            onDragStart={ev => { ev.dataTransfer.setData('text/plain', i); ev.currentTarget.style.opacity = '.45'; }}
                            onDragEnd={ev => { ev.currentTarget.style.opacity = '1'; }}
                            onDragOver={ev => { ev.preventDefault(); ev.currentTarget.classList.add('ov'); }}
                            onDragLeave={ev => { ev.currentTarget.classList.remove('ov'); }}
                            onDrop={ev => {
                                ev.preventDefault(); ev.currentTarget.classList.remove('ov');
                                const from = +ev.dataTransfer.getData('text/plain'); const to = i;
                                if (from !== to) onReorderSkills(from, to);
                            }}
                        >
                            <span>{s}</span>
                            <span className="chip-x" onClick={() => onDeleteSkill(i)}>✕</span>
                        </div>
                    ))}
                </div>
                <div className="sk-add" style={{ marginBottom: '18px' }}>
                    <div className="fw" style={{ flex: 1 }}>
                        <input value={skillInput} placeholder="Type skill + Enter" onChange={e => onSkillInputChange(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); onAddSkill(); } }} />
                    </div>
                    <button className="btn btn-g" onClick={onAddSkill}>Add</button>
                </div>
                {data.certifications.map((e, i) => (
                    <div key={e.id} className="ec">
                        <div className="eh">
                            <span className="et">Certification {i + 1}</span>
                            <button className="rm" onClick={() => onDeleteEntry('certifications', e.id)}>✕</button>
                        </div>
                        <div className="fr">
                            <div className="fw"><label>Name</label><input value={e.name} placeholder="AWS Solutions Architect" onChange={ev => upd('certifications', e.id, 'name', ev.target.value)} /></div>
                            <div className="fw"><label>Issuer</label><input value={e.issuer} placeholder="Amazon" onChange={ev => upd('certifications', e.id, 'issuer', ev.target.value)} /></div>
                        </div>
                        <div className="fr full"><div className="fw"><label>Year</label><input value={e.year} placeholder="2023" onChange={ev => upd('certifications', e.id, 'year', ev.target.value)} /></div></div>
                    </div>
                ))}
                <button className="add-btn" onClick={() => onAddEntry('certifications')}>＋ Add Certification</button>
            </div>

            {/* PROJECTS */}
            <div className={`fsec ${activeSection === 'projects' ? 'on' : ''}`}>
                <div className="sh">
                    <div className="sh-ic" style={{ background: 'linear-gradient(135deg,#7c5cfc,#12c2e9)' }}>🚀</div>
                    <span className="sh-tt">Projects</span>
                </div>
                {data.projects.map((e, i) => (
                    <div key={e.id} className="ec">
                        <div className="eh">
                            <span className="et">Project {i + 1}</span>
                            <button className="rm" onClick={() => onDeleteEntry('projects', e.id)}>✕</button>
                        </div>
                        <div className="fr">
                            <div className="fw"><label>Name</label><input value={e.name} placeholder="AI Chat App" onChange={ev => upd('projects', e.id, 'name', ev.target.value)} /></div>
                            <div className="fw"><label>Technologies</label><input value={e.tech} placeholder="React, Node.js" onChange={ev => upd('projects', e.id, 'tech', ev.target.value)} /></div>
                        </div>
                        <div className="fr full"><div className="fw"><label>URL</label><input value={e.url} placeholder="github.com/…" onChange={ev => upd('projects', e.id, 'url', ev.target.value)} /></div></div>
                        <div className="fr full"><div className="fw"><label>Description</label><textarea value={e.description} placeholder="What you built…" onChange={ev => upd('projects', e.id, 'description', ev.target.value)} /></div></div>
                    </div>
                ))}
                <button className="add-btn" onClick={() => onAddEntry('projects')}>＋ Add Project</button>
            </div>
        </div>
    );
}

export default FormPanel;
