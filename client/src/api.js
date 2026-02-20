const jsonHeaders = { 'Content-Type': 'application/json' };

export async function apiCall(url, data) {
    const res = await fetch(url, {
        method: 'POST',
        headers: jsonHeaders,
        body: JSON.stringify(data)
    });
    return res.json();
}

export async function apiLogin(data) {
    return apiCall('/api/login', data);
}

export async function apiRegister(data) {
    return apiCall('/api/register', data);
}

export async function apiLogout() {
    return fetch('/api/logout', { method: 'POST' }).then(r => r.json());
}

export async function apiGetMe() {
    const res = await fetch('/api/me');
    if (!res.ok) throw new Error('Unauthorized');
    return res.json();
}

export async function apiSaveResume(resumeData, template) {
    return fetch('/api/save-resume', {
        method: 'POST',
        headers: jsonHeaders,
        body: JSON.stringify({ resumeData, template })
    }).then(r => r.json());
}

export async function apiGetResume() {
    return fetch('/api/get-resume').then(r => r.json());
}

export async function apiUploadAvatar(avatar) {
    return fetch('/api/upload-avatar', {
        method: 'POST',
        headers: jsonHeaders,
        body: JSON.stringify({ avatar })
    }).catch(() => { });
}
