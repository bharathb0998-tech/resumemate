import React, { forwardRef } from 'react';
import ModernTemplate from './templates/ModernTemplate.jsx';
import MinimalTemplate from './templates/MinimalTemplate.jsx';
import CreativeTemplate from './templates/CreativeTemplate.jsx';

const TEMPLATES = [
    { key: 'modern', label: 'Modern' },
    { key: 'minimal', label: 'Minimal' },
    { key: 'creative', label: 'Creative' },
];

const PreviewPanel = forwardRef(function PreviewPanel({ data, template, onTemplateChange, onExport, wrapStyle }, ref) {
    return (
        <div className="pp" id="pp">
            <div className="ptb">
                <span className="ptb-lbl">Template:</span>
                {TEMPLATES.map(t => (
                    <button key={t.key} className={`tb ${template === t.key ? 'active' : ''}`} onClick={() => onTemplateChange(t.key)}>
                        {t.label}
                    </button>
                ))}
                <span style={{ flex: 1 }}></span>
                <button className="btn btn-g" style={{ padding: '5px 11px', fontSize: '11px', background: '#fff', color: '#333', borderColor: 'rgba(0,0,0,.15)' }} onClick={onExport}>📥 PDF</button>
            </div>
            <div className="psa">
                <div className="rc-wrap" style={wrapStyle}>
                    <div className="rc" ref={ref}>
                        {template === 'modern' && <ModernTemplate data={data} />}
                        {template === 'minimal' && <MinimalTemplate data={data} />}
                        {template === 'creative' && <CreativeTemplate data={data} />}
                    </div>
                </div>
            </div>
        </div>
    );
});

export default PreviewPanel;
