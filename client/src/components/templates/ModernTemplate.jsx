import React from 'react';

const x = s => (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function pImg(photo, style) {
    return photo ? <img src={photo} style={parseInlineStyle(style)} alt="" /> : null;
}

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

function ModernTemplate({ data }) {
    const p = data.personal;
    const contacts = [
        p.email && <span key="email" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '10px', color: 'rgba(255,255,255,.82)' }}>✉ {p.email}</span>,
        p.phone && <span key="phone" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '10px', color: 'rgba(255,255,255,.82)' }}>📱 {p.phone}</span>,
        p.linkedin && <span key="linkedin" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '10px', color: 'rgba(255,255,255,.82)' }}>🔗 {p.linkedin}</span>,
        p.address && <span key="address" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '10px', color: 'rgba(255,255,255,.82)' }}>📍 {p.address}</span>,
        p.website && <span key="website" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '10px', color: 'rgba(255,255,255,.82)' }}>🌐 {p.website}</span>,
    ].filter(Boolean);

    const secTitle = (label) => (
        <div style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: '#7c5cfc', paddingBottom: '5px', borderBottom: '2px solid #7c5cfc', marginBottom: '12px' }}>{label}</div>
    );

    const expH = data.experience.map((e, i) => (
        <div key={e.id || i} style={{ marginBottom: '17px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '6px', marginBottom: '3px' }}>
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#1a0533' }}>{e.role}</span>
                <span style={{ fontSize: '10px', color: '#888', whiteSpace: 'nowrap' }}>{e.startDate}{e.endDate ? ' – ' + e.endDate : ''}</span>
            </div>
            <div style={{ fontSize: '11px', color: '#7c5cfc', fontWeight: 600, marginBottom: '5px' }}>{e.company}</div>
            <div style={{ fontSize: '11px', color: '#555', lineHeight: '1.65' }} dangerouslySetInnerHTML={{ __html: x(e.description).replace(/\n/g, '<br>') }} />
        </div>
    ));

    const eduH = data.education.map((e, i) => (
        <div key={e.id || i} style={{ marginBottom: '12px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#1a0533' }}>{e.degree}{e.field ? ' in ' + e.field : ''}</div>
            <div style={{ fontSize: '11px', color: '#7c5cfc', fontWeight: 600 }}>{e.school}</div>
            <div style={{ fontSize: '10px', color: '#888' }}>{e.startYear}{e.endYear ? ' – ' + e.endYear : ''}</div>
        </div>
    ));

    const skH = data.skills.map((s, i) => (
        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', marginBottom: '7px' }}>
            <span style={{ color: '#333' }}>{s}</span>
            <div style={{ width: '70px', height: '4px', background: '#e0d8ff', borderRadius: '2px', flexShrink: 0 }}>
                <div style={{ width: '80%', height: '100%', background: '#7c5cfc', borderRadius: '2px' }}></div>
            </div>
        </div>
    ));

    const ceH = data.certifications.map((c, i) => (
        <div key={c.id || i} style={{ fontSize: '11px', padding: '5px 0', borderBottom: '1px solid #ece8f8', color: '#333' }}>
            {c.name}{c.issuer ? ' · ' + c.issuer : ''}{c.year ? ' (' + c.year + ')' : ''}
        </div>
    ));

    const prH = data.projects.map((pr, i) => (
        <div key={pr.id || i} style={{ marginBottom: '13px', padding: '11px', background: '#f0edff', borderRadius: '8px', borderLeft: '3px solid #7c5cfc' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#1a0533', marginBottom: '3px' }}>{pr.name}</div>
            {pr.tech && <div style={{ fontSize: '10px', color: '#7c5cfc', marginBottom: '4px' }}>{pr.tech}</div>}
            <div style={{ fontSize: '11px', color: '#555', lineHeight: '1.55' }} dangerouslySetInnerHTML={{ __html: x(pr.description).replace(/\n/g, '<br>') }} />
        </div>
    ));

    return (
        <>
            <div style={{ background: 'linear-gradient(135deg,#1a0533,#2d1054)', color: '#fff', padding: '34px 44px', display: 'flex', alignItems: 'center', gap: '26px' }}>
                {pImg(p.photo, 'width:82px;height:82px;border-radius:50%;border:3px solid rgba(255,255,255,.3);object-fit:cover;flex-shrink:0')}
                <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '26px', fontWeight: 700, marginBottom: '3px', letterSpacing: '-.4px' }}>{p.name || 'Your Name'}</div>
                    <div style={{ fontSize: '13px', color: 'rgba(255,255,255,.72)', marginBottom: '10px' }}>{p.title || 'Professional Title'}</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>{contacts}</div>
                </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '210px 1fr', minHeight: '900px' }}>
                <div style={{ background: '#f8f6ff', padding: '24px 20px', borderRight: '1px solid #e8e4f5' }}>
                    {eduH.length > 0 && <div style={{ marginBottom: '20px' }}>{secTitle('Education')}{eduH}</div>}
                    {skH.length > 0 && <div style={{ marginBottom: '20px' }}>{secTitle('Skills')}{skH}</div>}
                    {ceH.length > 0 && <div style={{ marginBottom: '20px' }}>{secTitle('Certifications')}{ceH}</div>}
                </div>
                <div style={{ padding: '24px 30px' }}>
                    {p.summary && <div style={{ marginBottom: '20px' }}>{secTitle('Summary')}<p style={{ fontSize: '11px', color: '#444', lineHeight: '1.75' }}>{p.summary}</p></div>}
                    {expH.length > 0 && <div style={{ marginBottom: '20px' }}>{secTitle('Experience')}{expH}</div>}
                    {prH.length > 0 && <div style={{ marginBottom: '20px' }}>{secTitle('Projects')}{prH}</div>}
                </div>
            </div>
        </>
    );
}

export default ModernTemplate;
