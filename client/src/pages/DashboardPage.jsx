import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { apiGetMe, apiGetResume, apiSaveResume, apiUploadAvatar, apiLogout } from '../api.js';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import FormPanel from '../components/FormPanel.jsx';
import PreviewPanel from '../components/PreviewPanel.jsx';
import './DashboardPage.css';

const uid = () => '_' + Math.random().toString(36).slice(2, 9);

const INITIAL_DATA = {
    personal: { name: '', title: '', email: '', phone: '', linkedin: '', website: '', address: '', summary: '', photo: '' },
    education: [],
    experience: [],
    skills: [],
    certifications: [],
    projects: []
};

/* ── Gradient stripping for PDF export ── */
function extractFirstColor(gradientStr) {
    // Try to find first rgb/rgba color
    const rgbMatch = gradientStr.match(/rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+[\s,)]/);
    if (rgbMatch) {
        const full = gradientStr.slice(rgbMatch.index).match(/rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+(?:\s*,\s*[\d.]+)?\s*\)/);
        if (full) return full[0];
    }
    // Try hex color
    const hexMatch = gradientStr.match(/#[0-9a-f]{3,8}\b/i);
    if (hexMatch) return hexMatch[0];
    return '#ffffff';
}

function stripGradients(el) {
    el.querySelectorAll('*').forEach(node => {
        const s = node.style;
        if (!s) return;
        ['background', 'backgroundImage'].forEach(prop => {
            const val = s[prop];
            if (!val || !val.includes('gradient')) return;
            s[prop] = extractFirstColor(val);
        });
        if (s.webkitTextFillColor === 'transparent' || s.webkitBackgroundClip === 'text') {
            s.webkitTextFillColor = '';
            s.webkitBackgroundClip = '';
            s.backgroundClip = '';
            s.background = s.background || '';
            if (!s.color) s.color = '#111';
        }
    });
}

function DashboardPage() {
    const navigate = useNavigate();
    const rcRef = useRef(null);
    const ppRef = useRef(null);
    const asTimerRef = useRef(null);

    const [me, setMe] = useState(null);
    const [data, setData] = useState(INITIAL_DATA);
    const [template, setTemplate] = useState('modern');
    const [activeSection, setActiveSection] = useState('personal');
    const [dark, setDark] = useState(true);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [autoSaveStatus, setAutoSaveStatus] = useState('');
    const [autoSaveText, setAutoSaveText] = useState('Ready');
    const [toastMsg, setToastMsg] = useState('');
    const [toastCls, setToastCls] = useState('ok');
    const [toastVisible, setToastVisible] = useState(false);
    const [skillInput, setSkillInput] = useState('');
    const [wrapStyle, setWrapStyle] = useState({});

    /* ── Toast ── */
    const toast = useCallback((msg, cls = 'ok') => {
        setToastMsg(msg);
        setToastCls(cls);
        setToastVisible(true);
        setTimeout(() => setToastVisible(false), 3500);
    }, []);

    /* ── Scale preview ── */
    const scale = useCallback(() => {
        const pp = document.getElementById('pp');
        if (!pp || pp.offsetWidth === 0) return;
        const avail = pp.clientWidth - 36;
        const sc = Math.min(1, avail / 794);
        const rcEl = rcRef.current;
        const h = rcEl ? rcEl.scrollHeight * sc : 1122 * sc;
        setWrapStyle({
            transform: `scale(${sc})`,
            transformOrigin: 'top left',
            height: h + 'px',
            width: (794 * sc) + 'px',
        });
    }, []);

    /* ── Boot ── */
    useEffect(() => {
        const s = localStorage.getItem('rb_user');
        if (!s) { navigate('/'); return; }
        const user = JSON.parse(s);
        setMe(user);

        (async () => {
            try {
                const u = await apiGetMe();
                const updated = { ...user, ...u };
                setMe(updated);
                localStorage.setItem('rb_user', JSON.stringify(updated));
            } catch {
                localStorage.removeItem('rb_user');
                navigate('/');
                return;
            }

            try {
                const d = await apiGetResume();
                if (d.resume) {
                    const { resumeData: rd, template: t } = d.resume;
                    if (rd) setData(prev => ({ ...prev, ...rd }));
                    if (t) setTemplate(t);
                }
            } catch { }
        })();
    }, [navigate]);

    /* ── Scale on resize + after data changes ── */
    useEffect(() => {
        scale();
        window.addEventListener('resize', scale);
        return () => window.removeEventListener('resize', scale);
    }, [scale]);

    useEffect(() => {
        requestAnimationFrame(scale);
    }, [data, template, scale]);

    /* ── Auto-save scheduling ── */
    const asSchedule = useCallback(() => {
        clearTimeout(asTimerRef.current);
        setAutoSaveStatus('saving');
        setAutoSaveText('Saving…');
        asTimerRef.current = setTimeout(() => {
            saveResume();
        }, 2800);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    /* ── Save ── */
    const dataRef = useRef(data);
    const templateRef = useRef(template);
    useEffect(() => { dataRef.current = data; }, [data]);
    useEffect(() => { templateRef.current = template; }, [template]);

    const saveResume = useCallback(async () => {
        clearTimeout(asTimerRef.current);
        try {
            const r = await apiSaveResume(dataRef.current, templateRef.current);
            if (r.success) {
                setAutoSaveStatus('saved');
                setAutoSaveText('Saved ✓');
                setTimeout(() => { setAutoSaveStatus(''); setAutoSaveText('Ready'); }, 2200);
            } else {
                setAutoSaveStatus('');
                setAutoSaveText('Unsaved');
            }
        } catch {
            setAutoSaveStatus('');
            setAutoSaveText('Offline');
        }
    }, []);

    /* ── Update handlers ── */
    const handleUpdate = useCallback((section, id, field, value) => {
        setData(prev => {
            if (section === 'personal') {
                return { ...prev, personal: { ...prev.personal, [field]: value } };
            }
            return {
                ...prev,
                [section]: prev[section].map(e => e.id === id ? { ...e, [field]: value } : e)
            };
        });
        asSchedule();
    }, [asSchedule]);

    const handleAddEntry = useCallback((section) => {
        setData(prev => {
            const newEntry = (() => {
                switch (section) {
                    case 'education': return { id: uid(), degree: '', field: '', school: '', startYear: '', endYear: '' };
                    case 'experience': return { id: uid(), role: '', company: '', startDate: '', endDate: '', description: '' };
                    case 'certifications': return { id: uid(), name: '', issuer: '', year: '' };
                    case 'projects': return { id: uid(), name: '', tech: '', url: '', description: '' };
                    default: return null;
                }
            })();
            if (!newEntry) return prev;
            return { ...prev, [section]: [...prev[section], newEntry] };
        });
    }, []);

    const handleDeleteEntry = useCallback((section, id) => {
        setData(prev => ({
            ...prev,
            [section]: prev[section].filter(e => e.id !== id)
        }));
        asSchedule();
    }, [asSchedule]);

    /* ── Skills ── */
    const handleAddSkill = useCallback(() => {
        const v = skillInput.trim();
        if (!v) return;
        setData(prev => {
            if (prev.skills.includes(v)) return prev;
            return { ...prev, skills: [...prev.skills, v] };
        });
        setSkillInput('');
        asSchedule();
    }, [skillInput, asSchedule]);

    const handleDeleteSkill = useCallback((i) => {
        setData(prev => ({
            ...prev,
            skills: prev.skills.filter((_, idx) => idx !== i)
        }));
        asSchedule();
    }, [asSchedule]);

    const handleReorderSkills = useCallback((from, to) => {
        setData(prev => {
            const arr = [...prev.skills];
            const [moved] = arr.splice(from, 1);
            arr.splice(to, 0, moved);
            return { ...prev, skills: arr };
        });
        asSchedule();
    }, [asSchedule]);

    /* ── Photo ── */
    const handlePhotoChange = useCallback((e) => {
        const f = e.target.files[0];
        if (!f) return;
        if (f.size > 2 * 1024 * 1024) { toast('Max 2 MB', 'err'); return; }
        const rd = new FileReader();
        rd.onload = ev => {
            const src = ev.target.result;
            setData(prev => ({ ...prev, personal: { ...prev.personal, photo: src } }));
            asSchedule();
            apiUploadAvatar(src);
        };
        rd.readAsDataURL(f);
    }, [asSchedule, toast]);

    /* ── Template ── */
    const handleTemplateChange = useCallback((name) => {
        setTemplate(name);
        asSchedule();
    }, [asSchedule]);

    /* ── Section navigation ── */
    const handleSectionChange = useCallback((s) => {
        setActiveSection(s);
        setSidebarOpen(false);
    }, []);

    /* ── Theme ── */
    const toggleTheme = useCallback(() => {
        setDark(d => !d);
    }, []);

    /* ── Logout ── */
    const handleLogout = useCallback(async () => {
        try { await apiLogout(); } catch { }
        localStorage.removeItem('rb_user');
        navigate('/');
    }, [navigate]);

    /* ── PDF Export ── */
    const exportPDF = useCallback(async () => {
        if (!dataRef.current.personal.name) { toast('Add your name first!', 'err'); return; }

        const banner = document.createElement('div');
        banner.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#08080f;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-family:sans-serif';
        banner.innerHTML = '<div style="width:50px;height:50px;border:4px solid rgba(255,255,255,.15);border-top-color:#7c5cfc;border-radius:50%;animation:spin .9s linear infinite;margin-bottom:18px"></div><div style="font-size:16px;font-weight:700;margin-bottom:6px">Building PDF…</div><div style="font-size:12px;opacity:.6">This takes a few seconds</div>';
        document.body.appendChild(banner);
        await new Promise(r => setTimeout(r, 80));

        const iframe = document.createElement('iframe');
        iframe.style.cssText = 'position:fixed;top:0;left:0;width:794px;height:auto;min-height:1122px;border:none;opacity:0;pointer-events:none;z-index:99998;overflow:visible';
        document.body.appendChild(iframe);
        await new Promise(r => setTimeout(r, 50));

        const iDoc = iframe.contentDocument;
        iDoc.open();
        iDoc.write(`<!DOCTYPE html><html><head>
      <meta charset="UTF-8">
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
      <style>
        *{box-sizing:border-box;margin:0;padding:0}
        html,body{width:794px;background:#fff;font-family:'DM Sans',sans-serif;font-size:12px;color:#222;overflow:visible}
        img{max-width:100%}
      </style>
    </head><body>${rcRef.current.innerHTML}</body></html>`);
        iDoc.close();

        try { await iframe.contentDocument.fonts.ready; } catch (e) { }
        await new Promise(r => setTimeout(r, 600));

        stripGradients(iDoc.body);

        // Convert CSS grid to flex for html2canvas compatibility
        iDoc.body.querySelectorAll('*').forEach(node => {
            const s = node.style;
            if (!s) return;
            if (s.display === 'grid' && s.gridTemplateColumns) {
                const cols = s.gridTemplateColumns;
                s.display = 'flex';
                s.flexWrap = 'nowrap';
                s.gridTemplateColumns = '';
                // Set explicit widths on children from grid column defs
                const colParts = cols.split(/\s+/).filter(Boolean);
                const children = Array.from(node.children);
                children.forEach((child, idx) => {
                    const colVal = colParts[idx] || '';
                    if (colVal.endsWith('px')) {
                        child.style.width = colVal;
                        child.style.flexShrink = '0';
                    } else if (colVal === '1fr' || colVal.includes('fr')) {
                        child.style.flex = '1';
                        child.style.minWidth = '0';
                    }
                });
            }
        });

        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

        const bodyH = Math.max(iDoc.body.scrollHeight, iDoc.body.offsetHeight, 1122);
        iframe.style.height = bodyH + 'px';
        await new Promise(r => setTimeout(r, 100));

        let canvas;
        try {
            canvas = await html2canvas(iDoc.body, {
                scale: 2,
                useCORS: true,
                allowTaint: true,
                logging: false,
                backgroundColor: '#ffffff',
                width: 794,
                height: bodyH,
                windowWidth: 794,
                windowHeight: bodyH,
                scrollX: 0,
                scrollY: 0,
                foreignObjectRendering: false,
            });
        } finally {
            document.body.removeChild(iframe);
        }

        try {
            const pdf = new jsPDF({ unit: 'px', format: 'a4', orientation: 'portrait' });
            const PW = pdf.internal.pageSize.getWidth();
            const PH = pdf.internal.pageSize.getHeight();
            const imgW = PW;
            const imgH = (canvas.height / canvas.width) * PW;

            let yOffset = 0;
            let pageNum = 0;

            while (yOffset < imgH) {
                if (pageNum > 0) pdf.addPage();
                const sliceH = Math.min(PH, imgH - yOffset);
                const srcY = Math.round((yOffset / imgH) * canvas.height);
                const srcH = Math.round((sliceH / imgH) * canvas.height);

                const tmp = document.createElement('canvas');
                tmp.width = canvas.width;
                tmp.height = srcH || 1;
                tmp.getContext('2d').drawImage(canvas, 0, srcY, canvas.width, srcH, 0, 0, canvas.width, srcH);

                pdf.addImage(tmp.toDataURL('image/jpeg', 0.96), 'JPEG', 0, 0, imgW, sliceH);
                yOffset += PH;
                pageNum++;
            }

            const fname = (dataRef.current.personal.name || 'Resume').replace(/[^a-zA-Z0-9_-]/g, '_') + '_Resume.pdf';
            pdf.save(fname);
            toast('PDF downloaded! 🎉', 'ok');
        } catch (err) {
            console.error('jsPDF error:', err);
            toast('PDF build failed: ' + err.message, 'err');
        } finally {
            document.body.removeChild(banner);
        }
    }, [toast]);

    if (!me) return null;

    return (
        <div className={`dashboard-body ${dark ? '' : 'light'}`}>
            <div className={`toast ${toastCls} ${toastVisible ? 'show' : ''}`}>{toastMsg}</div>

            <div className="app">
                <Sidebar
                    activeSection={activeSection}
                    onSectionChange={handleSectionChange}
                    userName={me.name}
                    userPhoto={data.personal.photo || me.avatar}
                    onSave={saveResume}
                    onExport={exportPDF}
                    onLogout={handleLogout}
                    isOpen={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />

                <div className="main">
                    <Topbar
                        autoSaveStatus={autoSaveStatus}
                        autoSaveText={autoSaveText}
                        dark={dark}
                        onToggleTheme={toggleTheme}
                        onSave={saveResume}
                        onExport={exportPDF}
                        onOpenSidebar={() => setSidebarOpen(true)}
                    />

                    <div className="panels">
                        <FormPanel
                            activeSection={activeSection}
                            onSectionChange={handleSectionChange}
                            data={data}
                            onUpdate={handleUpdate}
                            onAddEntry={handleAddEntry}
                            onDeleteEntry={handleDeleteEntry}
                            onPhotoChange={handlePhotoChange}
                            onAddSkill={handleAddSkill}
                            onDeleteSkill={handleDeleteSkill}
                            onReorderSkills={handleReorderSkills}
                            skillInput={skillInput}
                            onSkillInputChange={setSkillInput}
                        />

                        <PreviewPanel
                            ref={rcRef}
                            data={data}
                            template={template}
                            onTemplateChange={handleTemplateChange}
                            onExport={exportPDF}
                            wrapStyle={wrapStyle}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DashboardPage;
