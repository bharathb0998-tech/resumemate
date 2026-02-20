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

function MinimalTemplate({ data }) {
    const p = data.personal;
    const contacts = [
        p.email && <span key="email" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '10.5px', color: '#555' }}>✉ {p.email}</span>,
        p.phone && <span key="phone" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '10.5px', color: '#555' }}>📱 {p.phone}</span>,
        p.linkedin && <span key="linkedin" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '10.5px', color: '#555' }}>🔗 {p.linkedin}</span>,
        p.address && <span key="address" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '10.5px', color: '#555' }}>📍 {p.address}</span>,
        p.website && <span key="website" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '10.5px', color: '#555' }}>🌐 {p.website}</span>,
    ].filter(Boolean);

    const row = (lbl, body) => (
        <div key={lbl} style={{ display: 'grid', gridTemplateColumns: '128px 1fr', gap: '20px', marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid #f0f0f0' }}>
            <div style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: '#bbb', paddingTop: '2px' }}>{lbl}</div>
            <div>{body}</div>
        </div>
    );

    const expH = data.experience.map((e, i) => (
        <div key={e.id || i} style={{ marginBottom: '15px' }}>
            <div style={{ fontSize: '13px', fontWeight: 700, color: '#111', marginBottom: '2px' }}>{e.role}</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#888', marginBottom: '5px' }}>
                <span>{e.company}</span><span>{e.startDate}{e.endDate ? ' – ' + e.endDate : ''}</span>
            </div>
            <div style={{ fontSize: '11px', color: '#444', lineHeight: '1.7' }} dangerouslySetInnerHTML={{ __html: x(e.description).replace(/\n/g, '<br>') }} />
        </div>
    ));

    const eduH = data.education.map((e, i) => (
        <div key={e.id || i} style={{ marginBottom: '10px' }}>
            <div style={{ fontSize: '13px', fontWeight: 700, color: '#111' }}>{e.degree}{e.field ? ' in ' + e.field : ''}</div>
            <div style={{ fontSize: '11px', color: '#888' }}>{e.school} · {e.startYear}{e.endYear ? ' – ' + e.endYear : ''}</div>
        </div>
    ));

    const skH = (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {data.skills.map((s, i) => (
                <span key={i} style={{ padding: '4px 10px', background: '#f0f0f0', borderRadius: '100px', fontSize: '11px', color: '#444' }}>{s}</span>
            ))}
        </div>
    );

    const prH = data.projects.map((pr, i) => (
        <div key={pr.id || i} style={{ marginBottom: '11px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#111' }}>
                {pr.name}{pr.tech && <span style={{ fontSize: '10px', color: '#888', fontWeight: 400 }}> · {pr.tech}</span>}
            </div>
            <div style={{ fontSize: '11px', color: '#444', lineHeight: '1.6' }} dangerouslySetInnerHTML={{ __html: x(pr.description).replace(/\n/g, '<br>') }} />
        </div>
    ));

    const ceH = data.certifications.map((c, i) => (
        <div key={c.id || i} style={{ fontSize: '11px', marginBottom: '5px', color: '#444' }}>
            {c.name}{c.issuer ? ' — ' + c.issuer : ''}{c.year ? ' (' + c.year + ')' : ''}
        </div>
    ));

    return (
        <div style={{ padding: '44px 52px', minHeight: '1122px', background: '#fff' }}>
            <div style={{ marginBottom: '28px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                        <div style={{ fontSize: '34px', fontWeight: 700, color: '#111', letterSpacing: '-1px', marginBottom: '3px' }}>{p.name || 'Your Name'}</div>
                        <div style={{ fontSize: '13px', color: '#888' }}>{p.title || 'Professional Title'}</div>
                    </div>
                    {pImg(p.photo, 'width:66px;height:66px;border-radius:8px;object-fit:cover;border:2px solid #eee')}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', marginTop: '14px', paddingTop: '14px', borderTop: '2px solid #111' }}>{contacts}</div>
            </div>
            {p.summary && row('Summary', <p style={{ fontSize: '11px', color: '#444', lineHeight: '1.75' }}>{p.summary}</p>)}
            {expH.length > 0 && row('Experience', expH)}
            {eduH.length > 0 && row('Education', eduH)}
            {data.skills.length > 0 && row('Skills', skH)}
            {ceH.length > 0 && row('Certifications', ceH)}
            {prH.length > 0 && row('Projects', prH)}
        </div>
    );
}

export default MinimalTemplate;
