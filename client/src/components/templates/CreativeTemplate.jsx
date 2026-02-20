import React from 'react';

const x = s => (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function parseInlineStyle(str) {
    const style = {};
    str.split(';').forEach(part => {
        const [key, val] = part.split(':').map(s => s && s.trim());
        if (key && val) {
            const camel = key.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
            style[camel] = val;
        }
    });
    return style;
}

function pImg(photo, style) {
    return photo ? <img src={photo} style={parseInlineStyle(style)} alt="" /> : null;
}

function CreativeTemplate({ data }) {
    const p = data.personal;

    const sideC = [
        p.email && <div key="email" style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '10px', color: 'rgba(255,255,255,.76)', marginBottom: '7px' }}>✉ {p.email}</div>,
        p.phone && <div key="phone" style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '10px', color: 'rgba(255,255,255,.76)', marginBottom: '7px' }}>📱 {p.phone}</div>,
        p.linkedin && <div key="linkedin" style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '10px', color: 'rgba(255,255,255,.76)', marginBottom: '7px' }}>🔗 {p.linkedin}</div>,
        p.address && <div key="address" style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '10px', color: 'rgba(255,255,255,.76)', marginBottom: '7px' }}>📍 {p.address}</div>,
        p.website && <div key="website" style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '10px', color: 'rgba(255,255,255,.76)', marginBottom: '7px' }}>🌐 {p.website}</div>,
    ].filter(Boolean);

    const sideSec = (lbl, body) => (
        <div key={lbl} style={{ padding: '16px 18px 6px' }}>
            <div style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '.15em', textTransform: 'uppercase', color: '#12c2e9', marginBottom: '10px', borderBottom: '1px solid rgba(18,194,233,.25)', paddingBottom: '6px' }}>{lbl}</div>
            {body}
        </div>
    );

    const sideSkH = data.skills.map((s, i) => (
        <div key={i} style={{ marginBottom: '8px' }}>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,.84)', marginBottom: '3px' }}>{s}</div>
            <div style={{ height: '3px', background: 'rgba(255,255,255,.14)', borderRadius: '2px' }}>
                <div style={{ width: '80%', height: '100%', background: '#12c2e9', borderRadius: '2px' }}></div>
            </div>
        </div>
    ));

    const sideCeH = data.certifications.map((c, i) => (
        <div key={c.id || i} style={{ fontSize: '10px', color: 'rgba(255,255,255,.7)', padding: '5px 0', borderBottom: '1px solid rgba(255,255,255,.08)' }}>
            {c.name}{c.year ? ' · ' + c.year : ''}
        </div>
    ));

    const sideEduH = data.education.map((e, i) => (
        <div key={e.id || i} style={{ marginBottom: '10px' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,.9)' }}>{e.degree}</div>
            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,.55)' }}>{e.school} · {e.startYear}{e.endYear ? ' – ' + e.endYear : ''}</div>
        </div>
    ));

    const mainSec = (lbl, body) => (
        <div key={lbl} style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px', fontSize: '10px', fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: '#1e3a6e', marginBottom: '13px' }}>
                <span style={{ width: '20px', height: '3px', background: 'linear-gradient(90deg,#12c2e9,#7c5cfc)', borderRadius: '2px', display: 'inline-block', flexShrink: 0 }}></span>{lbl}
            </div>
            {body}
        </div>
    );

    const expH = data.experience.map((e, i) => (
        <div key={e.id || i} style={{ marginBottom: '15px', paddingBottom: '15px', borderBottom: '1px solid #f0f0f0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#0a1628' }}>{e.role}</span>
                <span style={{ fontSize: '10px', background: '#e8f4fd', color: '#1e3a6e', padding: '2px 8px', borderRadius: '100px', fontWeight: 600, whiteSpace: 'nowrap' }}>{e.startDate}{e.endDate ? ' – ' + e.endDate : ''}</span>
            </div>
            <div style={{ fontSize: '11px', color: '#12c2e9', fontWeight: 600, marginBottom: '5px' }}>{e.company}</div>
            <div style={{ fontSize: '11px', color: '#555', lineHeight: '1.65' }} dangerouslySetInnerHTML={{ __html: x(e.description).replace(/\n/g, '<br>') }} />
        </div>
    ));

    const prH = data.projects.map((pr, i) => (
        <div key={pr.id || i} style={{ padding: '10px', background: 'linear-gradient(135deg,#f0f7ff,#f8f0ff)', borderRadius: '8px', marginBottom: '10px', borderLeft: '3px solid #12c2e9' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#0a1628', marginBottom: '2px' }}>{pr.name}</div>
            {pr.tech && <div style={{ fontSize: '10px', color: '#12c2e9', marginBottom: '3px' }}>{pr.tech}</div>}
            <div style={{ fontSize: '11px', color: '#555', lineHeight: '1.55' }} dangerouslySetInnerHTML={{ __html: x(pr.description).replace(/\n/g, '<br>') }} />
        </div>
    ));

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '228px 1fr', minHeight: '1122px' }}>
            <div style={{ background: '#0a1628', color: '#fff' }}>
                <div style={{ background: 'linear-gradient(180deg,#1e3a6e,#0a1628)', padding: '30px 20px 24px', textAlign: 'center' }}>
                    {pImg(p.photo, 'width:76px;height:76px;border-radius:50%;object-fit:cover;border:3px solid rgba(18,194,233,.5);margin:0 auto 12px auto;display:block')}
                    <div style={{ fontSize: '17px', fontWeight: 700, lineHeight: '1.2', marginBottom: '5px' }}>{p.name || 'Your Name'}</div>
                    <div style={{ fontSize: '10px', color: '#12c2e9', fontWeight: 600, letterSpacing: '.05em', textTransform: 'uppercase' }}>{p.title || 'Professional Title'}</div>
                </div>
                {sideC.length > 0 && sideSec('Contact', sideC)}
                {sideSkH.length > 0 && sideSec('Skills', sideSkH)}
                {sideCeH.length > 0 && sideSec('Certifications', sideCeH)}
                {sideEduH.length > 0 && sideSec('Education', sideEduH)}
            </div>
            <div style={{ padding: '30px 26px', background: '#fff' }}>
                {p.summary && mainSec('About Me', <p style={{ fontSize: '11px', color: '#444', lineHeight: '1.75' }}>{p.summary}</p>)}
                {expH.length > 0 && mainSec('Experience', expH)}
                {prH.length > 0 && mainSec('Projects', prH)}
            </div>
        </div>
    );
}

export default CreativeTemplate;
