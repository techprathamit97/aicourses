/* ─────────────────────────────────────────────────────────────────────
   AI Courses Academy — Blog Admin (static, export-based)
   - No backend required. Loads /blogs/blogs.json, edits in the browser,
     autosaves to localStorage, and exports an updated blogs.json to upload.
   - Images are saved by PATH (/image/filename.ext) — not embedded as base64.
     When you pick an image the admin records the path and adds the file to a
     "Files to copy" list. After exporting, copy those files into /image/ on
     the server alongside the updated blogs.json.
   - The password below is a LIGHT gate only (static sites can't keep secrets).
     Real publishing happens when you upload the exported file to the server.
   ──────────────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  const ADMIN_PASSWORD = 'aicourses'; // ← change this to your own passphrase
  const AUTH_KEY = 'aica-admin-auth';
  const DRAFT_KEY = 'aica-admin-blog-draft';
  const BLOG_URL = '/blogs/blogs.json';

  /* ── image file tracker ─────────────────────────────────────────────
     Maps  path  →  { file, objectUrl }  for files picked this session.
     Lets us show a preview and list files the user must copy to /image/.
  ──────────────────────────────────────────────────────────────────── */
  const imagePicks = new Map(); // path → { file, objectUrl }
  let imageDirectoryHandle = null;

  /**
   * Register a picked image file.
   * Returns the canonical path  /image/<sanitised-filename>
   * and stores the file + a temporary object URL for previews.
   */
  function registerImage(file) {
    // Sanitise filename: lowercase, replace spaces with hyphens, keep extension
    const safe = file.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9.\-_]/g, '');
    const path = '/image/' + safe;
    // Revoke any previous object URL for this path to avoid memory leaks
    if (imagePicks.has(path)) URL.revokeObjectURL(imagePicks.get(path).objectUrl);
    imagePicks.set(path, { file, objectUrl: URL.createObjectURL(file) });
    return path;
  }

  /** Returns a src suitable for <img> previews: objectUrl if available, else path */
  function previewSrc(path) {
    if (!path) return '';
    if (imagePicks.has(path)) return imagePicks.get(path).objectUrl;
    return path; // already on server
  }

  async function saveImageToFolder(file, path) {
    if (!window.showDirectoryPicker) return false;

    try {
      if (!imageDirectoryHandle) {
        imageDirectoryHandle = await window.showDirectoryPicker({
          mode: 'readwrite',
          id: 'skillforge-training-image-folder'
        });
      }

      const permission = await imageDirectoryHandle.queryPermission({ mode: 'readwrite' });
      if (permission !== 'granted') {
        const requested = await imageDirectoryHandle.requestPermission({ mode: 'readwrite' });
        if (requested !== 'granted') return false;
      }

      const filename = path.substring('/image/'.length);
      const handle = await imageDirectoryHandle.getFileHandle(filename, { create: true });
      const writable = await handle.createWritable();
      await writable.write(file);
      await writable.close();
      toast('Image saved to the selected /image/ folder', 'pub');
      return true;
    } catch (error) {
      if (error.name !== 'AbortError') {
        console.error('Could not save image to the selected folder', error);
        toast('Could not save to the local folder. Use the download option instead.', 'err');
      }
      return false;
    }
  }

  const icons = {
    lock: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="4" y="10" width="16" height="11" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="15" r="1.4" fill="currentColor"/></svg>',
    info: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/><path d="M12 11v5M12 8h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    edit: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M4 20h4L19 9l-4-4L4 16v4Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M14 6l4 4" stroke="currentColor" stroke-width="1.6"/></svg>',
    trash: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    image: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.6"/><circle cx="9" cy="10" r="1.6" stroke="currentColor" stroke-width="1.4"/><path d="m4 18 5-5 4 3 3-2 4 4" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    up: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="m6 14 6-6 6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    down: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="m6 10 6 6 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    x: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    bold: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M7 5h6a3.5 3.5 0 0 1 0 7H7V5Zm0 7h7a3.5 3.5 0 0 1 0 7H7v-7Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    italic: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M10 5h7M7 19h7M14 5l-4 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    underline: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M7 5v6a5 5 0 0 0 10 0V5M5 20h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    link: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M10 14a4 4 0 0 0 6 .5l2-2a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6-.5l-2 2a4 4 0 0 0 6 6l1-1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    ul: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M9 6h11M9 12h11M9 18h11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="4.5" cy="6" r="1.2" fill="currentColor"/><circle cx="4.5" cy="12" r="1.2" fill="currentColor"/><circle cx="4.5" cy="18" r="1.2" fill="currentColor"/></svg>',
    ol: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M10 6h10M10 12h10M10 18h10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M4 5h1.3v3.2M4 8.2h2.2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><path d="M4.1 13.4c.2-.7 2-.8 2 .3 0 .8-1.8 1.2-2 2.3h2.1" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    clear: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M7 7h11M10 7l-2 12M15 7l-.6 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="m14 15 5 5m0-5-5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    download: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M12 4v10m0 0 4-4m-4 4-4-4M5 19h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    upload: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M12 20V10m0 0 4 4m-4-4-4 4M5 5h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    logout: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M10 5H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h4M15 12H9m6 0-3-3m3 3-3 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    eye: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="2.5" stroke="currentColor" stroke-width="1.6"/></svg>',
    back: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  /* ── small helpers ───────────────────────────────────────────────── */
  const root = document.getElementById('admin-root') || document.body;
  const escAttr = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const escHtml = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const slugify = s => String(s || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const today = () => new Date().toISOString().slice(0, 10);
  const isDataUrl = s => typeof s === 'string' && s.startsWith('data:');
  // readDataURL kept for compatibility but no longer used for export
  const readDataURL = file => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); });

  function toast(msg, type) {
    document.querySelector('.admin-toast')?.remove();
    const t = document.createElement('div');
    t.className = 'admin-toast' + (type === 'err' ? ' admin-toast-err' : type === 'pub' ? ' admin-toast-pub' : '');
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }

  /* ── LOGIN ───────────────────────────────────────────────────────── */
  function renderLogin() {
    if (sessionStorage.getItem(AUTH_KEY) === '1') { location.replace('/admin/blog/'); return; }
    root.innerHTML = `
      <div class="admin-login-page">
        <form class="admin-login-card" id="login-form">
          <div class="admin-login-icon">${icons.lock}</div>
          <h1>Admin access</h1>
          <p>Sign in to manage blog posts.</p>
          <div class="admin-login-security-note">${icons.info}<span>Light gate only &mdash; posts go live when you upload the exported file.</span></div>
          <div class="field"><label>Password</label><input type="password" id="login-pass" class="text-input" autocomplete="current-password" required></div>
          <button class="button button-primary" type="submit" style="width:100%">Sign in</button>
          <p class="error-text" id="login-err" hidden style="margin-top:12px">Incorrect password. Try again.</p>
        </form>
      </div>`;
    const form = document.getElementById('login-form');
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (document.getElementById('login-pass').value === ADMIN_PASSWORD) {
        sessionStorage.setItem(AUTH_KEY, '1');
        location.href = '/admin/blog/';
      } else {
        document.getElementById('login-err').hidden = false;
      }
    });
  }

  /* ── BLOG ADMIN ──────────────────────────────────────────────────── */
  let posts = [];
  let current = null;        // post being edited
  let slugTouched = false;
  let usingDraft = false;

  function persist() { try { localStorage.setItem(DRAFT_KEY, JSON.stringify(posts)); } catch (e) { /* storage full / blocked */ } }

  function blankPost() {
    return { id: uid(), slug: '', title: '', excerpt: '', category: '', author: 'AI Courses Academy', publishedAt: today(), readTime: '5 min read', coverImage: '', tags: [], status: 'live', sections: [{ type: 'text', content: '' }] };
  }

  async function renderBlogAdmin() {
    if (sessionStorage.getItem(AUTH_KEY) !== '1') { location.replace('/admin/login/'); return; }
    root.innerHTML = `<div class="admin-shell">
      <header class="admin-header">
        <div class="admin-header-left"><span class="admin-brand">${icons.edit} Blog Admin</span></div>
        <div class="admin-header-right" id="admin-actions"></div>
      </header>
      <div class="admin-body" id="admin-body"><div class="admin-loading"><div class="admin-spinner"></div><span>Loading posts&hellip;</span></div></div>
    </div>`;

    const draft = localStorage.getItem(DRAFT_KEY);
    if (draft) {
      try { posts = JSON.parse(draft); usingDraft = true; } catch (e) { posts = []; }
    }
    if (!usingDraft) {
      try {
        const res = await fetch(BLOG_URL, { cache: 'no-store' });
        posts = await res.json();
      } catch (e) { posts = []; }
    }
    posts.forEach(p => { if (!p.id) p.id = uid(); if (!p.tags) p.tags = []; if (!p.sections) p.sections = []; if (!p.status) p.status = 'live'; });
    renderList();
  }

  function headerActions(view) {
    const el = document.getElementById('admin-actions');
    if (!el) return;
    if (view === 'list') {
      el.innerHTML = `
        <button class="button button-ghost button-small" id="act-import">${icons.upload} Import</button>
        <button class="button button-ghost button-small" id="act-export">${icons.download} Export blogs.json</button>
        <button class="button button-primary button-small" id="act-new">${icons.plus} New post</button>
        <button class="button button-ghost button-small" id="act-logout">${icons.logout} Log out</button>
        <input type="file" id="import-file" accept="application/json,.json" hidden>`;
      el.querySelector('#act-new').onclick = () => { current = blankPost(); slugTouched = false; renderEdit(); };
      el.querySelector('#act-export').onclick = exportJSON;
      el.querySelector('#act-logout').onclick = () => { sessionStorage.removeItem(AUTH_KEY); location.href = '/admin/login/'; };
      const fileInput = el.querySelector('#import-file');
      el.querySelector('#act-import').onclick = () => fileInput.click();
      fileInput.onchange = async e => {
        const f = e.target.files[0]; if (!f) return;
        try {
          const data = JSON.parse(await f.text());
          if (!Array.isArray(data)) throw new Error('not an array');
          posts = data; posts.forEach(p => { if (!p.id) p.id = uid(); if (!p.tags) p.tags = []; if (!p.sections) p.sections = []; if (!p.status) p.status = 'live'; });
          usingDraft = true; persist(); renderList(); toast('Imported ' + posts.length + ' posts');
        } catch (err) { toast('Could not read that file as blogs JSON', 'err'); }
      };
    } else {
      el.innerHTML = `<button class="button button-ghost button-small" id="act-top-list">${icons.back} All posts</button>`;
      el.querySelector('#act-top-list').onclick = () => renderList();
    }
  }

  /* ── list view ───────────────────────────────────────────────────── */
  function renderList() {
    headerActions('list');
    const body = document.getElementById('admin-body');
    const draftBanner = usingDraft
      ? `<div class="admin-how-it-works" style="border-color:rgba(255,130,112,.35);background:rgba(255,130,112,.05)">${icons.info}<span>You are viewing <em>locally saved</em> changes that are not published yet. Use <strong>Export blogs.json</strong> and upload the file to publish, or <button type="button" id="reload-server" style="background:none;border:none;color:hsl(var(--primary));cursor:pointer;text-decoration:underline;font:inherit;padding:0">reload the published version</button> to discard them.</span></div>`
      : '';
    const cards = posts.length ? posts.map(cardHTML).join('') : `<div class="blog-empty" style="grid-column:1/-1">No posts yet. Click <strong>New post</strong> to create one.</div>`;
    body.innerHTML = `<div class="admin-list-view">
      <div class="admin-list-header"><div><h1>Blog posts</h1><p class="muted" style="margin:0;font-size:13px">${posts.length} post${posts.length === 1 ? '' : 's'}</p></div></div>
      ${draftBanner}
      <div class="admin-how-it-works">${icons.info}<span><strong>How publishing works:</strong> edits save in this browser automatically. When ready, click <em>Export blogs.json</em> and upload the file to <code>/blogs/blogs.json</code> (and <code>/public/blogs/blogs.json</code>) on your server.</span></div>
      <div class="admin-posts-grid">${cards}</div>
    </div>`;

    body.querySelector('#reload-server')?.addEventListener('click', async () => {
      if (!confirm('Discard local changes and reload the published posts?')) return;
      localStorage.removeItem(DRAFT_KEY); usingDraft = false;
      try { posts = await (await fetch(BLOG_URL, { cache: 'no-store' })).json(); posts.forEach(p => { if (!p.id) p.id = uid(); if (!p.tags) p.tags = []; if (!p.sections) p.sections = []; if (!p.status) p.status = 'live'; }); } catch (e) { posts = []; }
      renderList(); toast('Reloaded published posts');
    });

    body.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => { current = posts.find(p => p.id === b.dataset.edit); slugTouched = true; renderEdit(); });
    body.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      const p = posts.find(x => x.id === b.dataset.del);
      if (p && confirm('Delete "' + (p.title || 'Untitled') + '"?')) { posts = posts.filter(x => x.id !== p.id); usingDraft = true; persist(); renderList(); toast('Post deleted'); }
    });
  }

  function cardHTML(p) {
    const cover = p.coverImage
      ? `<div class="admin-post-cover"><img src="${escAttr(p.coverImage)}" alt=""></div>`
      : `<div class="admin-post-cover blog-card-cover-fallback"><span>${escHtml(p.category || 'Post')}</span></div>`;
    const badge = p.status === 'draft' ? '<span class="admin-status-badge admin-status-draft">Draft</span>' : '<span class="admin-status-badge admin-status-live">Live</span>';
    const tags = (p.tags || []).slice(0, 3).map(t => `<span class="course-badge badge-teal">${escHtml(t)}</span>`).join('');
    return `<article class="admin-post-card${p.status === 'draft' ? '' : ' admin-post-published'}">
      ${cover}
      <div class="admin-post-body">
        <div class="admin-post-meta">${badge}<span class="muted" style="font:11px var(--app-font-mono)">${escHtml(p.publishedAt || '')}</span></div>
        <h3>${escHtml(p.title || 'Untitled post')}</h3>
        <p>${escHtml(p.excerpt || '')}</p>
        <div class="admin-post-tags">${tags}</div>
      </div>
      <div class="admin-post-actions">
        <button class="button button-ghost button-small" data-edit="${p.id}">${icons.edit} Edit</button>
        <a class="button button-ghost button-small" href="/blog/${encodeURIComponent(p.slug || '')}/" target="_blank" rel="noopener">${icons.eye} View</a>
        <button class="button button-ghost button-small" data-del="${p.id}" style="margin-left:auto">${icons.trash}</button>
      </div>
    </article>`;
  }

  /* ── edit view ───────────────────────────────────────────────────── */
  function renderEdit() {
    headerActions('edit');
    const p = current;
    const body = document.getElementById('admin-body');
    body.innerHTML = `<div class="admin-edit-view">
      <div class="admin-edit-main">
        <div class="admin-section-card">
          <h2 class="admin-section-title">Post details</h2>
          <label class="field full"><span class="field-label">Title</span><input id="f-title" class="text-input admin-heading-input" value="${escAttr(p.title)}" placeholder="Post title"></label>
          <label class="field full"><span class="field-label">Excerpt</span><textarea id="f-excerpt" class="text-input" rows="2" placeholder="Short summary shown in the blog list">${escHtml(p.excerpt)}</textarea></label>
          <div class="form-grid">
            <label class="field"><span class="field-label">Category</span><input id="f-category" class="text-input" value="${escAttr(p.category)}" placeholder="e.g. Generative AI"></label>
            <label class="field"><span class="field-label">Author</span><input id="f-author" class="text-input" value="${escAttr(p.author)}"></label>
            <label class="field"><span class="field-label">Published date</span><input id="f-date" type="date" class="text-input" value="${escAttr(p.publishedAt)}"></label>
            <label class="field"><span class="field-label">Read time</span><input id="f-read" class="text-input" value="${escAttr(p.readTime)}" placeholder="5 min read"></label>
          </div>
        </div>
        <div class="admin-section-card">
          <h2 class="admin-section-title">Content</h2>
          <div id="content-sections"></div>
          <div class="admin-add-section-row">
            <button class="admin-add-section-btn" type="button" data-add="heading">${icons.plus} Heading</button>
            <button class="admin-add-section-btn" type="button" data-add="text">${icons.plus} Text block</button>
            <button class="admin-add-section-btn" type="button" data-add="image">${icons.plus} Image</button>
          </div>
        </div>
        <div class="admin-bottom-actions">
          <button class="button button-ghost" type="button" id="cancel-edit">Cancel</button>
          <button class="button button-primary" type="button" id="save-edit">Save post</button>
        </div>
      </div>
      <aside class="admin-edit-sidebar">
        <div class="admin-section-card">
          <h2 class="admin-section-title">Cover image</h2>
          <div id="cover-block" class="admin-cover-upload"></div>
          <label class="field full" style="margin-top:12px"><span class="field-label">or type image path directly</span><input id="f-cover-url" class="text-input" value="${isDataUrl(p.coverImage) ? '' : escAttr(p.coverImage)}" placeholder="/image/cover.jpg"></label>
        </div>
        <div class="admin-section-card">
          <h2 class="admin-section-title">Status</h2>
          <label class="field full"><span class="field-label">Visibility</span><select id="f-status" class="select-input"><option value="live"${p.status !== 'draft' ? ' selected' : ''}>Live (shown on blog)</option><option value="draft"${p.status === 'draft' ? ' selected' : ''}>Draft (hidden)</option></select></label>
        </div>
        <div class="admin-section-card">
          <h2 class="admin-section-title">Slug</h2>
          <label class="field full"><span class="field-label">URL slug</span><input id="f-slug" class="text-input" value="${escAttr(p.slug)}" placeholder="auto from title"></label>
          <p class="muted" style="margin:8px 0 0;font-size:11px">Page: /blog/<span id="slug-preview">${escHtml(p.slug || 'your-slug')}</span>/</p>
        </div>
        <div class="admin-section-card">
          <h2 class="admin-section-title">Tags</h2>
          <div class="admin-tag-input-row"><input id="tag-input" class="text-input" placeholder="Add a tag and press Enter"><button class="button button-ghost button-small" type="button" id="tag-add">Add</button></div>
          <div class="admin-tag-list" id="tag-list"></div>
        </div>
        <div class="admin-section-card">
          <h2 class="admin-section-title">Outline</h2>
          <div id="section-outline"></div>
        </div>
      </aside>
    </div>`;

    // field bindings
    const bind = (id, key, after) => { const el = document.getElementById(id); el.addEventListener('input', () => { p[key] = el.value; if (after) after(); }); };
    bind('f-title', 'title', () => { if (!slugTouched) { p.slug = slugify(p.title); const s = document.getElementById('f-slug'); s.value = p.slug; updateSlugPreview(); } });
    bind('f-excerpt', 'excerpt');
    bind('f-category', 'category');
    bind('f-author', 'author');
    bind('f-date', 'publishedAt');
    bind('f-read', 'readTime');
    document.getElementById('f-status').addEventListener('change', e => { p.status = e.target.value; });
    const slugEl = document.getElementById('f-slug');
    slugEl.addEventListener('input', () => { slugTouched = true; p.slug = slugify(slugEl.value); if (slugEl.value !== p.slug) slugEl.value = p.slug; updateSlugPreview(); });
    document.getElementById('f-cover-url').addEventListener('input', e => {
      const val = e.target.value.trim();
      current.coverImage = val;
      renderCover();
    });

    document.querySelectorAll('[data-add]').forEach(b => b.onclick = () => {
      p.sections.push(b.dataset.add === 'image' ? { type: 'image', content: '' } : b.dataset.add === 'heading' ? { type: 'heading', content: '' } : { type: 'text', content: '' });
      renderSections();
    });
    document.getElementById('cancel-edit').onclick = () => renderList();
    document.getElementById('save-edit').onclick = saveCurrent;

    // tags
    const tagInput = document.getElementById('tag-input');
    const addTag = () => { const v = tagInput.value.trim(); if (v && !p.tags.includes(v)) { p.tags.push(v); tagInput.value = ''; renderTags(); } };
    document.getElementById('tag-add').onclick = addTag;
    tagInput.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } });

    renderCover(); renderTags(); renderSections(); updateSlugPreview(); renderFilesList();
  }

  function updateSlugPreview() { const s = document.getElementById('slug-preview'); if (s) s.textContent = current.slug || 'your-slug'; }

  function renderCover() {
    const el = document.getElementById('cover-block'); if (!el) return;
    const p = current;
    if (p.coverImage) {
      const src = previewSrc(p.coverImage);
      const isPicked = imagePicks.has(p.coverImage);
      el.innerHTML = `
        <div class="admin-cover-preview">
          <img src="${escAttr(src)}" alt="">
          ${isPicked ? `<span class="admin-image-pick-badge">${icons.info} Copy to /image/</span>` : ''}
          <button class="admin-cover-remove" type="button" id="cover-remove">${icons.x} Remove</button>
        </div>
        ${isPicked ? `<p class="admin-image-copy-note">${icons.info} Copy <code>${escHtml(p.coverImage)}</code> to your server's <code>/image/</code> folder when publishing.</p>` : ''}`;
      el.querySelector('#cover-remove').onclick = () => {
        p.coverImage = '';
        const u = document.getElementById('f-cover-url');
        if (u) u.value = '';
        renderCover();
      };
    } else {
      el.innerHTML = `
        <label class="admin-upload-btn" id="cover-upload-label">
          ${icons.image}<span>Pick cover image</span>
          <input type="file" accept="image/*" hidden id="cover-file-input">
        </label>
        <p class="admin-image-copy-note" style="margin-top:8px">${icons.info} The image file will be saved as <code>/image/filename</code> in the JSON. You copy the actual file to the server's <code>/image/</code> folder.</p>`;
      el.querySelector('#cover-file-input').onchange = async e => {
        const file = e.target.files[0];
        if (!file) return;
        const path = registerImage(file);
        p.coverImage = path;
        const u = document.getElementById('f-cover-url');
        if (u) u.value = path;
        renderCover();
        renderFilesList();
        toast('Image registered: ' + path);
        await saveImageToFolder(file, path);
      };
    }
  }

  function renderTags() {
    const el = document.getElementById('tag-list'); if (!el) return;
    el.innerHTML = current.tags.map((t, i) => `<span class="admin-tag">${escHtml(t)}<button type="button" data-rt="${i}" aria-label="Remove tag">${icons.x}</button></span>`).join('');
    el.querySelectorAll('[data-rt]').forEach(b => b.onclick = () => { current.tags.splice(+b.dataset.rt, 1); renderTags(); });
  }

  function renderSections() {
    const wrap = document.getElementById('content-sections'); if (!wrap) return;
    if (!current.sections.length) { wrap.innerHTML = `<p class="muted" style="font-size:13px;margin:0 0 6px">No content yet &mdash; add a heading, text block, or image below.</p>`; renderOutline(); return; }
    wrap.innerHTML = current.sections.map((s, i) => sectionHTML(s, i)).join('');
    current.sections.forEach((s, i) => {
      const el = wrap.querySelector(`[data-sec="${i}"]`);
      el.querySelector('[data-up]').onclick = () => moveSection(i, -1);
      el.querySelector('[data-down]').onclick = () => moveSection(i, 1);
      el.querySelector('[data-del]').onclick = () => { current.sections.splice(i, 1); renderSections(); };
      if (s.type === 'heading') {
        el.querySelector('input').addEventListener('input', e => { s.content = e.target.value; renderOutline(); });
      } else if (s.type === 'text') {
        const bodyEl = el.querySelector('.rte-body');
        bodyEl.addEventListener('input', () => { s.content = bodyEl.innerHTML; });
        wireToolbar(el, bodyEl);
      } else if (s.type === 'image') {
        el.querySelector('input[type=file]').onchange = async e => {
          const file = e.target.files[0];
          if (!file) return;
          const path = registerImage(file);
          s.content = path;
          // update the path input if present
          const pathInput = el.querySelector('input[type=text]');
          if (pathInput) pathInput.value = path;
          renderSections();
          renderFilesList();
          toast('Image registered: ' + path);
          await saveImageToFolder(file, path);
        };
        const pathEl = el.querySelector('input[type=text]');
        if (pathEl) pathEl.addEventListener('input', e => { s.content = e.target.value.trim(); });
      }
    });
    renderOutline();
  }

  function moveSection(i, dir) {
    const j = i + dir;
    if (j < 0 || j >= current.sections.length) return;
    const arr = current.sections;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    renderSections();
  }

  function sectionHTML(s, i) {
    const header = `<div class="admin-cs-header"><span class="admin-cs-type-badge">${s.type}</span><div class="admin-cs-controls">
      <button class="rte-btn" type="button" data-up title="Move up">${icons.up}</button>
      <button class="rte-btn" type="button" data-down title="Move down">${icons.down}</button>
      <button class="rte-btn" type="button" data-del title="Delete section">${icons.trash}</button>
    </div></div>`;
    let inner = '';
    if (s.type === 'heading') {
      inner = `<input class="text-input admin-heading-input" value="${escAttr(s.content)}" placeholder="Section heading (renders as H2)">`;
    } else if (s.type === 'text') {
      inner = rteHTML(s.content);
    } else {
      const preview = s.content ? `<div class="admin-image-preview"><img src="${escAttr(previewSrc(s.content))}" alt="">${imagePicks.has(s.content) ? `<span class="admin-image-pick-badge">${icons.info} Copy to /image/</span>` : ''}</div>` : '';
      const copyNote = s.content && imagePicks.has(s.content) ? `<p class="admin-image-copy-note">${icons.info} Copy <code>${escHtml(s.content)}</code> to your server's <code>/image/</code> folder when publishing.</p>` : '';
      inner = `<div class="admin-image-section">${preview}
        <label class="admin-upload-btn">${icons.image}<span>Pick image</span><input type="file" accept="image/*" hidden></label>
        ${copyNote}
        <label class="field full" style="margin-top:10px"><span class="field-label">or type image path directly</span><input type="text" class="text-input" value="${isDataUrl(s.content) ? '' : escAttr(s.content)}" placeholder="/image/photo.jpg"></label>
      </div>`;
    }
    return `<div class="admin-content-section" data-sec="${i}">${header}${inner}</div>`;
  }

  function rteHTML(content) {
    const b = (cmd, label, title) => `<button class="rte-btn" type="button" data-cmd="${cmd}" title="${title}">${label}</button>`;
    return `<div class="rte-wrapper"><div class="rte-toolbar">
      ${b('bold', icons.bold, 'Bold')}${b('italic', icons.italic, 'Italic')}${b('underline', icons.underline, 'Underline')}
      <span class="rte-sep"></span>
      ${b('h2', 'H2', 'Heading 2')}${b('h3', 'H3', 'Heading 3')}${b('p', 'P', 'Paragraph')}
      <span class="rte-sep"></span>
      ${b('ul', icons.ul, 'Bullet list')}${b('ol', icons.ol, 'Numbered list')}
      <span class="rte-sep"></span>
      ${b('link', icons.link, 'Add link')}${b('clear', icons.clear, 'Clear formatting')}
    </div><div class="rte-body" contenteditable="true" data-placeholder="Write content here&hellip;">${content || ''}</div></div>`;
  }

  function wireToolbar(sectionEl, bodyEl) {
    sectionEl.querySelectorAll('.rte-toolbar [data-cmd]').forEach(btn => {
      btn.addEventListener('mousedown', e => e.preventDefault()); // keep selection in the editor
      btn.addEventListener('click', () => {
        bodyEl.focus();
        const cmd = btn.dataset.cmd;
        try {
          if (cmd === 'bold' || cmd === 'italic' || cmd === 'underline') document.execCommand(cmd);
          else if (cmd === 'ul') document.execCommand('insertUnorderedList');
          else if (cmd === 'ol') document.execCommand('insertOrderedList');
          else if (cmd === 'h2') document.execCommand('formatBlock', false, 'H2');
          else if (cmd === 'h3') document.execCommand('formatBlock', false, 'H3');
          else if (cmd === 'p') document.execCommand('formatBlock', false, 'P');
          else if (cmd === 'clear') document.execCommand('removeFormat');
          else if (cmd === 'link') { const url = prompt('Link URL:', 'https://'); if (url) document.execCommand('createLink', false, url); }
        } catch (e) { /* execCommand unsupported */ }
        bodyEl.dispatchEvent(new Event('input'));
      });
    });
  }

  function renderOutline() {
    const el = document.getElementById('section-outline'); if (!el) return;
    if (!current.sections.length) { el.innerHTML = '<p class="muted" style="font-size:12px;margin:0">No sections yet.</p>'; return; }
    el.innerHTML = current.sections.map((s, i) => {
      const label = s.type === 'heading' ? (s.content || 'Heading') : s.type === 'image' ? 'Image' : (s.content ? s.content.replace(/<[^>]+>/g, ' ').trim().slice(0, 40) || 'Text' : 'Text');
      return `<div class="admin-sidebar-section-item"><span style="color:hsl(var(--primary))">${i + 1}</span><span>${escHtml(label)}</span></div>`;
    }).join('');
  }

  function saveCurrent() {
    const p = current;
    if (!p.title.trim()) { toast('Please add a title first', 'err'); document.getElementById('f-title')?.focus(); return; }
    if (!p.slug) p.slug = slugify(p.title);
    // ensure slug is unique
    let base = p.slug, n = 2;
    while (posts.some(x => x.id !== p.id && x.slug === p.slug)) p.slug = base + '-' + (n++);
    p.updatedAt = today();
    if (!posts.some(x => x.id === p.id)) posts.unshift(p);
    usingDraft = true; persist();
    toast('Saved (locally). Export to publish.', 'pub');
    renderList();
  }

  /* ── files-to-copy panel ─────────────────────────────────────────── */
  function renderFilesList() {
    // Show/update a panel in the edit sidebar listing images to copy
    const sidebar = document.querySelector('.admin-edit-sidebar');
    if (!sidebar) return;
    let panel = sidebar.querySelector('.admin-files-panel');
    if (!panel) {
      panel = document.createElement('div');
      panel.className = 'admin-section-card admin-files-panel';
      sidebar.appendChild(panel);
    }
    if (!imagePicks.size) { panel.style.display = 'none'; return; }
    panel.style.display = '';
    panel.innerHTML = `<h2 class="admin-section-title">${icons.upload} Files to copy to /image/</h2>
      <p class="admin-image-copy-note" style="margin-bottom:10px">After exporting <code>blogs.json</code>, copy these files into the <code>/image/</code> folder on your server:</p>
      <ul class="admin-files-list">
        ${[...imagePicks.entries()].map(([path, { file }]) =>
          `<li><span class="admin-file-path">${escHtml(path)}</span><span class="admin-file-name muted">${escHtml(file.name)}</span></li>`
        ).join('')}
      </ul>
      <button class="button button-ghost button-small" type="button" id="download-all-images" style="margin-top:10px;width:100%">${icons.download} Download all image files</button>`;
    panel.querySelector('#download-all-images').onclick = downloadAllImages;
  }

  function downloadAllImages() {
    if (!imagePicks.size) { toast('No images picked yet', 'err'); return; }
    // Download each image file individually (browsers allow this for object URLs)
    let delay = 0;
    imagePicks.forEach(({ file, objectUrl }, path) => {
      setTimeout(() => {
        const a = document.createElement('a');
        a.href = objectUrl;
        a.download = file.name;
        document.body.appendChild(a);
        a.click();
        a.remove();
      }, delay);
      delay += 400; // stagger downloads to avoid browser blocking
    });
    toast('Downloading ' + imagePicks.size + ' image file(s)…', 'pub');
  }

  function exportJSON() {
    // Strip any stale base64 data URLs — replace with empty string (shouldn't happen, but safe)
    const clean = posts.map(({ id, slug, title, excerpt, category, author, publishedAt, readTime, coverImage, tags, status, sections }) => {
      const cleanCover = isDataUrl(coverImage) ? '' : (coverImage || '');
      const cleanSections = (sections || []).map(s => {
        if (s.type === 'image' && isDataUrl(s.content)) return { ...s, content: '' };
        return s;
      });
      return { id, slug, title, excerpt, category, author, publishedAt, readTime, coverImage: cleanCover, tags: tags || [], status: status || 'live', sections: cleanSections };
    });

    const blob = new Blob([JSON.stringify(clean, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'blogs.json'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    // Show reminder about image files if any were picked
    if (imagePicks.size) {
      const fileList = [...imagePicks.keys()].map(p => `  • ${p}`).join('\n');
      setTimeout(() => {
        const overlay = document.createElement('div');
        overlay.className = 'admin-export-overlay';
        overlay.innerHTML = `<div class="admin-export-modal">
          <h2>${icons.download} Export complete</h2>
          <p><strong>blogs.json</strong> has been downloaded.</p>
          <div class="admin-export-steps">
            <div class="admin-export-step"><span class="admin-step-num">1</span><span>Upload <code>blogs.json</code> to <code>/blogs/blogs.json</code> on your server</span></div>
            <div class="admin-export-step"><span class="admin-step-num">2</span><span>Also upload it to <code>/public/blogs/blogs.json</code></span></div>
            <div class="admin-export-step"><span class="admin-step-num">3</span><span>Copy these image files to <code>/image/</code> on your server:</span></div>
          </div>
          <ul class="admin-files-list" style="margin:12px 0">
            ${[...imagePicks.entries()].map(([path, { file }]) =>
              `<li><span class="admin-file-path">${escHtml(path)}</span><span class="admin-file-name muted">${escHtml(file.name)}</span></li>`
            ).join('')}
          </ul>
          <div class="admin-export-actions">
            <button class="button button-primary" id="dl-imgs-modal">${icons.download} Download image files</button>
            <button class="button button-ghost" id="close-export-modal">Done</button>
          </div>
        </div>`;
        document.body.appendChild(overlay);
        overlay.querySelector('#dl-imgs-modal').onclick = () => { downloadAllImages(); };
        overlay.querySelector('#close-export-modal').onclick = () => overlay.remove();
        overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
      }, 300);
    } else {
      toast('blogs.json downloaded — upload to /blogs/blogs.json', 'pub');
    }
  }

  /* ── boot ────────────────────────────────────────────────────────── */
  const mode = document.body.dataset.admin;
  if (mode === 'login') renderLogin();
  else if (mode === 'blog') renderBlogAdmin();
})();
