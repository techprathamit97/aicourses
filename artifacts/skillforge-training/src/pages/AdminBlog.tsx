import { useState, useEffect, useRef, useCallback, type ChangeEvent } from 'react';
import { useLocation } from 'wouter';
import {
  Plus, Trash2, ArrowUp, ArrowDown,
  Image as ImageIcon, Type, Heading2,
  Save, LogOut, Eye, X, Upload, Globe,
  CheckCircle, AlertCircle, Edit3, FileDown,
  EyeOff,
} from 'lucide-react';
import RichTextEditor from '@/components/RichTextEditor';
import {
  type BlogPost, type BlogSection,
  isAdminAuthed, adminLogout, slugify,
  loadAllPostsForAdmin, saveAllPosts, exportBlogsJSON,
} from '@/lib/blogStore';

// ── helpers ────────────────────────────────────────────────────────
function uid() { return Math.random().toString(36).slice(2, 10); }

type SectionWithId = BlogSection & { _id: string };

function blankPost(): Omit<BlogPost, 'id'> & { _sections: SectionWithId[] } {
  return {
    slug: '', title: '', excerpt: '', category: '',
    author: 'AI Course Academy',
    publishedAt: new Date().toISOString().slice(0, 10),
    readTime: '5 min read', coverImage: '',
    tags: [], sections: [],
    published: false,
    _sections: [{ _id: uid(), type: 'text', content: '' }],
  };
}

// ── Component ──────────────────────────────────────────────────────
export default function AdminBlog() {
  const [, navigate] = useLocation();

  useEffect(() => {
    if (!isAdminAuthed()) navigate('/admin/login');
  }, [navigate]);

  const [posts, setPosts]           = useState<BlogPost[]>([]);
  const [view, setView]             = useState<'list' | 'edit' | 'preview'>('list');
  const [editing, setEditing]       = useState<(Omit<BlogPost,'id'> & { _sections: SectionWithId[]; _editId?: string }) | null>(null);
  const [toast, setToast]           = useState<{ msg: string; type: 'ok' | 'err' | 'pub' } | null>(null);
  const [tagInput, setTagInput]     = useState('');
  const coverRef                    = useRef<HTMLInputElement>(null);
  const fileRef                     = useRef<HTMLInputElement>(null);
  const uploadTarget                = useRef<string | null>(null);

  // Load posts from localStorage on mount
  useEffect(() => { setPosts(loadAllPostsForAdmin()); }, []);

  // ── persist helpers ──────────────────────────────────────────────
  async function persist(updated: BlogPost[], flashMsg?: string) {
    setPosts(updated);
    const result = await saveAllPosts(updated);
    if (result.ok) {
      flash(flashMsg || `✅ Saved! ${result.count} post(s) are now live for all users.`, 'pub');
    } else {
      // Still saved locally — show warning
      flash(`⚠️ Saved locally but server sync failed: ${result.error}. Posts are in your browser. Try exporting manually.`, 'err');
    }
  }

  function flash(msg: string, type: 'ok' | 'err' | 'pub' = 'ok') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  }

  // ── list actions ─────────────────────────────────────────────────
  function startNew() {
    setEditing(blankPost());
    setView('edit');
  }

  function startEdit(post: BlogPost) {
    setEditing({
      ...post,
      _editId: post.id,
      _sections: post.sections.map(s => ({ ...s, _id: uid() })),
    });
    setView('edit');
  }

  function deletePost(id: string) {
    if (!window.confirm('Delete this post permanently?')) return;
    const updated = posts.filter(p => p.id !== id);
    void persist(updated, '🗑️ Post deleted and server updated.');
  }

  function togglePublish(id: string) {
    const updated = posts.map(p =>
      p.id === id ? { ...p, published: !p.published } : p
    );
    const post = updated.find(p => p.id === id)!;
    void persist(
      updated,
      post.published
        ? '🟢 Published! Visible to all users now.'
        : '⚫ Unpublished. Hidden from visitors.',
    );
  }

  // ── save (draft or publish) ───────────────────────────────────────
  function savePost(andPublish: boolean) {
    if (!editing) return;
    const { _sections, _editId, ...rest } = editing;

    if (!rest.title.trim())  { flash('Title is required.', 'err'); return; }
    if (!rest.slug.trim())   { flash('Slug is required.',  'err'); return; }

    const cleanSections: BlogSection[] = _sections.map(({ _id, ...s }) => s as BlogSection);
    const final: BlogPost = {
      ...rest,
      id:        _editId || uid(),
      sections:  cleanSections,
      published: andPublish ? true : rest.published,
    };

    const updated = _editId
      ? posts.map(p => p.id === _editId ? final : p)
      : [final, ...posts];

    setView('list');
    void persist(
      updated,
      andPublish
        ? '🟢 Published! Post is now live for all users on aicourses.cloud.'
        : '💾 Saved as draft. Click Publish when ready.',
    );
  }

  // ── section helpers ───────────────────────────────────────────────
  const updateSection = useCallback((id: string, patch: Partial<BlogSection>) => {
    setEditing(prev => prev ? {
      ...prev,
      _sections: prev._sections.map(s =>
        s._id === id ? { ...s, ...patch } as SectionWithId : s
      ),
    } : prev);
  }, []);

  function addSection(type: BlogSection['type']) {
    if (!editing) return;
    const ns: SectionWithId =
      type === 'image'   ? { _id: uid(), type: 'image',   src: '',  caption: '' } :
      type === 'heading' ? { _id: uid(), type: 'heading', content: '' } :
                           { _id: uid(), type: 'text',    content: '' };
    setEditing({ ...editing, _sections: [...editing._sections, ns] });
  }

  function removeSection(id: string) {
    if (!editing) return;
    setEditing({ ...editing, _sections: editing._sections.filter(s => s._id !== id) });
  }

  function moveSection(id: string, dir: -1 | 1) {
    if (!editing) return;
    const arr = [...editing._sections];
    const i   = arr.findIndex(s => s._id === id);
    const j   = i + dir;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    setEditing({ ...editing, _sections: arr });
  }

  // ── image upload → base64 ─────────────────────────────────────────
  function handleSectionImage(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !uploadTarget.current) return;
    const reader = new FileReader();
    reader.onload = ev => updateSection(uploadTarget.current!, {
      type: 'image', src: ev.target?.result as string,
    });
    reader.readAsDataURL(file);
    e.target.value = '';
  }

  function handleCoverImage(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    const reader = new FileReader();
    reader.onload = ev => setEditing({ ...editing, coverImage: ev.target?.result as string });
    reader.readAsDataURL(file);
    e.target.value = '';
  }

  // ── tags ──────────────────────────────────────────────────────────
  function addTag() {
    if (!tagInput.trim() || !editing) return;
    if (!editing.tags.includes(tagInput.trim()))
      setEditing({ ...editing, tags: [...editing.tags, tagInput.trim()] });
    setTagInput('');
  }
  function removeTag(t: string) {
    if (editing) setEditing({ ...editing, tags: editing.tags.filter(x => x !== t) });
  }

  // ── title → slug auto-gen ─────────────────────────────────────────
  function onTitleChange(title: string) {
    if (!editing) return;
    const autoSlug = !editing._editId &&
      (editing.slug === '' || editing.slug === slugify(editing.title));
    setEditing({ ...editing, title, slug: autoSlug ? slugify(title) : editing.slug });
  }

  // ─────────────────────── RENDER ───────────────────────────────────
  return (
    <div className="admin-shell">
      {/* hidden inputs */}
      <input ref={fileRef}  type="file" accept="image/*" style={{ display: 'none' }} onChange={handleSectionImage} />
      <input ref={coverRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleCoverImage} />

      {/* Toast */}
      {toast && (
        <div className={`admin-toast ${toast.type === 'err' ? 'admin-toast-err' : toast.type === 'pub' ? 'admin-toast-pub' : ''}`}>
          {toast.type === 'err' ? <AlertCircle size={15} /> : <CheckCircle size={15} />}
          <span>{toast.msg}</span>
        </div>
      )}

      {/* Header */}
      <header className="admin-header">
        <div className="admin-header-left">
          <div className="admin-brand">⚙ AI Academy — Blog Admin</div>
          {view !== 'list' && (
            <button type="button" className="button button-ghost button-small" onClick={() => setView('list')}>
              ← Back
            </button>
          )}
        </div>
        <div className="admin-header-right">
          {view === 'list' && (
            <button type="button" className="button button-ghost button-small"
              onClick={() => exportBlogsJSON(posts)} title="Download blogs.json — commit to GitHub to publish for all users">
              <FileDown size={13} /> Export &amp; Publish
            </button>
          )}
          {view === 'edit' && (
            <>
              <button type="button" className="button button-ghost button-small" onClick={() => setView('preview')}>
                <Eye size={13} /> Preview
              </button>
              <button type="button" className="button button-ghost button-small" onClick={() => savePost(false)}>
                <Save size={13} /> Save Draft
              </button>
              <button type="button" className="button button-primary button-small" onClick={() => savePost(true)}>
                <Globe size={13} /> Publish Now
              </button>
            </>
          )}
          {view === 'preview' && (
            <button type="button" className="button button-ghost button-small" onClick={() => setView('edit')}>
              <Edit3 size={13} /> Back to Edit
            </button>
          )}
          <button type="button" className="button button-ghost button-small"
            onClick={() => { adminLogout(); navigate('/'); }}>
            <LogOut size={13} /> Logout
          </button>
        </div>
      </header>

      <div className="admin-body">

        {/* ── LIST ── */}
        {view === 'list' && (
          <div className="admin-list-view">
            <div className="admin-list-header">
              <div>
                <h1>Blog Posts</h1>
                <p className="muted" style={{ fontSize: 13 }}>
                  {posts.filter(p => p.published).length} published · {posts.filter(p => !p.published).length} drafts
                  &nbsp;— posts are stored in your browser and served instantly.
                </p>
              </div>
              <button type="button" className="button button-primary" onClick={startNew}>
                <Plus size={15} /> New Post
              </button>
            </div>

            <div className="admin-how-it-works">
              <CheckCircle size={15} />
              <span>
                <strong>How to publish for all users:</strong> Write post → <em>Save</em> → click <em>Export &amp; Publish</em> → replace <code>public/blogs/blogs.json</code> in your GitHub repo → Netlify auto-deploys in ~30 seconds → everyone sees the post.
              </span>
            </div>

            {posts.length === 0 && (
              <div className="blog-empty" style={{ marginTop: 32 }}>
                No posts yet. Click <strong>New Post</strong> to create your first.
              </div>
            )}

            <div className="admin-posts-grid">
              {posts.map(post => (
                <div key={post.id} className={`admin-post-card ${post.published ? 'admin-post-published' : ''}`}>
                  {post.coverImage && (
                    <div className="admin-post-cover">
                      <img src={post.coverImage} alt={post.title} />
                    </div>
                  )}
                  <div className="admin-post-body">
                    <div className="admin-post-meta">
                      <span className="article-tag">{post.category || 'Uncategorised'}</span>
                      <span className={`admin-status-badge ${post.published ? 'admin-status-live' : 'admin-status-draft'}`}>
                        {post.published ? '● Live' : '○ Draft'}
                      </span>
                    </div>
                    <h3>{post.title || <em className="muted">Untitled</em>}</h3>
                    <p>{post.excerpt}</p>
                    <div className="admin-post-date muted" style={{ fontSize: 11, marginTop: 6 }}>
                      {post.publishedAt} · {post.readTime}
                    </div>
                    <div className="admin-post-tags" style={{ marginTop: 8 }}>
                      {post.tags.map(t => <span key={t} className="project-skill-tag">{t}</span>)}
                    </div>
                  </div>
                  <div className="admin-post-actions">
                    <button type="button" className="button button-ghost button-small" onClick={() => startEdit(post)}>
                      <Edit3 size={12} /> Edit
                    </button>
                    <button
                      type="button"
                      className={`button button-small ${post.published ? 'button-ghost' : 'button-primary'}`}
                      onClick={() => togglePublish(post.id)}
                    >
                      {post.published ? <><EyeOff size={12} /> Unpublish</> : <><Globe size={12} /> Publish</>}
                    </button>
                    <button type="button" className="button button-ghost button-small"
                      style={{ color: 'hsl(var(--secondary))' }} onClick={() => deletePost(post.id)}>
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── EDIT ── */}
        {view === 'edit' && editing && (
          <div className="admin-edit-view">
            <div className="admin-edit-main">

              {/* Meta card */}
              <div className="admin-section-card">
                <h2 className="admin-section-title">Post Details</h2>

                <div className="field">
                  <label>Title *</label>
                  <input className="text-input" value={editing.title}
                    onChange={e => onTitleChange(e.target.value)} placeholder="Post title" />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div className="field">
                    <label>Slug * <span className="muted" style={{ fontWeight: 400 }}>(URL)</span></label>
                    <input className="text-input" value={editing.slug}
                      onChange={e => setEditing({ ...editing, slug: slugify(e.target.value) })}
                      placeholder="post-url-slug" />
                  </div>
                  <div className="field">
                    <label>Category</label>
                    <input className="text-input" value={editing.category}
                      onChange={e => setEditing({ ...editing, category: e.target.value })}
                      placeholder="e.g. Generative AI" />
                  </div>
                  <div className="field">
                    <label>Author</label>
                    <input className="text-input" value={editing.author}
                      onChange={e => setEditing({ ...editing, author: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Publish Date</label>
                    <input type="date" className="text-input" value={editing.publishedAt}
                      onChange={e => setEditing({ ...editing, publishedAt: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Read Time</label>
                    <input className="text-input" value={editing.readTime}
                      onChange={e => setEditing({ ...editing, readTime: e.target.value })}
                      placeholder="e.g. 7 min read" />
                  </div>
                </div>

                <div className="field">
                  <label>Excerpt</label>
                  <textarea className="text-input" style={{ minHeight: 80, resize: 'vertical' }}
                    value={editing.excerpt}
                    onChange={e => setEditing({ ...editing, excerpt: e.target.value })}
                    placeholder="Short description shown on the blog listing page" />
                </div>

                {/* Tags */}
                <div className="field">
                  <label>Tags</label>
                  <div className="admin-tag-input-row">
                    <input className="text-input" style={{ flex: 1 }} value={tagInput}
                      onChange={e => setTagInput(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } }}
                      placeholder="Type tag + Enter" />
                    <button type="button" className="button button-ghost button-small" onClick={addTag}>
                      <Plus size={13} /> Add
                    </button>
                  </div>
                  {editing.tags.length > 0 && (
                    <div className="admin-tag-list">
                      {editing.tags.map(tag => (
                        <span key={tag} className="admin-tag">
                          {tag}
                          <button type="button" onClick={() => removeTag(tag)} aria-label={`Remove ${tag}`}>
                            <X size={10} />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Cover image */}
                <div className="field">
                  <label>Cover Image</label>
                  {editing.coverImage ? (
                    <div className="admin-cover-preview">
                      <img src={editing.coverImage} alt="Cover" />
                      <button type="button" className="admin-cover-remove"
                        onClick={() => setEditing({ ...editing, coverImage: '' })}>
                        <X size={14} /> Remove
                      </button>
                    </div>
                  ) : (
                    <label className="admin-upload-btn">
                      <Upload size={16} /> <span>Upload cover image</span>
                      <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleCoverImage} />
                    </label>
                  )}
                </div>
              </div>

              {/* Sections */}
              <div className="admin-section-card">
                <h2 className="admin-section-title">Content Sections</h2>
                <p className="muted" style={{ fontSize: 12, marginBottom: 20 }}>
                  Add unlimited sections — rich text, headings, or images. Reorder with arrows.
                </p>

                {editing._sections.map((sec, idx) => (
                  <div key={sec._id} className="admin-content-section">
                    <div className="admin-cs-header">
                      <span className="admin-cs-type-badge">
                        {sec.type === 'text' ? <Type size={12} /> : sec.type === 'heading' ? <Heading2 size={12} /> : <ImageIcon size={12} />}
                        {sec.type}
                      </span>
                      <div className="admin-cs-controls">
                        <button type="button" className="rte-btn" title="Move up"
                          onClick={() => moveSection(sec._id, -1)} disabled={idx === 0}><ArrowUp size={13} /></button>
                        <button type="button" className="rte-btn" title="Move down"
                          onClick={() => moveSection(sec._id, 1)} disabled={idx === editing._sections.length - 1}><ArrowDown size={13} /></button>
                        <button type="button" className="rte-btn" title="Delete"
                          style={{ color: 'hsl(var(--secondary))' }} onClick={() => removeSection(sec._id)}><Trash2 size={13} /></button>
                      </div>
                    </div>

                    {sec.type === 'heading' && (
                      <input className="text-input admin-heading-input" value={sec.content}
                        onChange={e => updateSection(sec._id, { content: e.target.value })}
                        placeholder="Section heading…" />
                    )}

                    {sec.type === 'text' && (
                      <RichTextEditor
                        value={sec.content}
                        onChange={html => updateSection(sec._id, { content: html })}
                        placeholder="Write your content here…"
                        minHeight={160}
                      />
                    )}

                    {sec.type === 'image' && (
                      <div className="admin-image-section">
                        {sec.src ? (
                          <div className="admin-image-preview">
                            <img src={sec.src} alt={sec.caption || ''} />
                            <button type="button" className="admin-cover-remove"
                              onClick={() => updateSection(sec._id, { src: '' })}>
                              <X size={14} /> Remove
                            </button>
                          </div>
                        ) : (
                          <button type="button" className="admin-upload-btn"
                            onClick={() => { uploadTarget.current = sec._id; fileRef.current?.click(); }}>
                            <Upload size={16} /> <span>Upload image</span>
                          </button>
                        )}
                        <input className="text-input" style={{ marginTop: 10 }}
                          value={(sec as { caption?: string }).caption || ''}
                          onChange={e => updateSection(sec._id, { caption: e.target.value })}
                          placeholder="Image caption (optional)" />
                      </div>
                    )}
                  </div>
                ))}

                <div className="admin-add-section-row">
                  <button type="button" className="admin-add-section-btn" onClick={() => addSection('text')}>
                    <Type size={14} /> Add Text Block
                  </button>
                  <button type="button" className="admin-add-section-btn" onClick={() => addSection('heading')}>
                    <Heading2 size={14} /> Add Heading
                  </button>
                  <button type="button" className="admin-add-section-btn" onClick={() => addSection('image')}>
                    <ImageIcon size={14} /> Add Image
                  </button>
                </div>
              </div>

              {/* Bottom action row */}
              <div className="admin-bottom-actions">
                <button type="button" className="button button-ghost" onClick={() => setView('list')}>Cancel</button>
                <button type="button" className="button button-ghost" onClick={() => setView('preview')}>
                  <Eye size={14} /> Preview
                </button>
                <button type="button" className="button button-ghost" onClick={() => savePost(false)}>
                  <Save size={14} /> Save Draft
                </button>
                <button type="button" className="button button-primary" onClick={() => savePost(true)}>
                  <Globe size={14} /> Publish Now
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="admin-edit-sidebar">
              <div className="admin-section-card">
                <h3 className="admin-section-title">Publish</h3>
                <button type="button" className="button button-primary"
                  style={{ width: '100%', justifyContent: 'center', marginBottom: 10 }}
                  onClick={() => savePost(true)}>
                  <Globe size={14} /> Publish Now
                </button>
                <button type="button" className="button button-ghost"
                  style={{ width: '100%', justifyContent: 'center', marginBottom: 10 }}
                  onClick={() => savePost(false)}>
                  <Save size={14} /> Save as Draft
                </button>
                <button type="button" className="button button-ghost"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => setView('preview')}>
                  <Eye size={14} /> Preview
                </button>
                <div className="admin-publish-note">
                  <strong>How to go live for everyone</strong>
                  Save draft here → go to post list → click <em>Export &amp; Publish</em> → commit <code>blogs.json</code> to GitHub → Netlify auto-deploys in ~30 seconds.
                </div>
              </div>
              <div className="admin-section-card">
                <h3 className="admin-section-title">Sections ({editing._sections.length})</h3>
                {editing._sections.map((s, i) => (
                  <div key={s._id} className="admin-sidebar-section-item">
                    <span className="muted">{i + 1}.</span>
                    <span>{s.type === 'heading' ? `Heading: ${s.content.slice(0, 22) || 'empty'}` : s.type === 'image' ? 'Image' : 'Text block'}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        )}

        {/* ── PREVIEW ── */}
        {view === 'preview' && editing && (
          <div className="admin-preview-view">
            <div className="admin-preview-notice">
              <Eye size={14} /> Preview —&nbsp;
              <button type="button" onClick={() => setView('edit')}
                style={{ background: 'none', border: 'none', color: 'hsl(var(--primary))', cursor: 'pointer', font: 'inherit', textDecoration: 'underline' }}>
                back to edit
              </button>
              &nbsp;·&nbsp;
              <button type="button" onClick={() => savePost(true)}
                style={{ background: 'none', border: 'none', color: 'hsl(var(--primary))', cursor: 'pointer', font: 'inherit', textDecoration: 'underline' }}>
                publish now
              </button>
            </div>
            <article className="article-page">
              <div className="eyebrow">{editing.category || 'Uncategorised'}</div>
              <h1>{editing.title || 'Untitled Post'}</h1>
              <p className="article-dek">{editing.excerpt}</p>
              <div className="article-byline">
                <span className="avatar">AC</span>
                <span>{editing.author} · {editing.publishedAt} · {editing.readTime}</span>
              </div>
              {editing.coverImage && (
                <img src={editing.coverImage} alt={editing.title}
                  style={{ width: '100%', maxHeight: 420, objectFit: 'cover', borderRadius: 16, marginBottom: 32 }} />
              )}
              <div className="article-content">
                {editing._sections.map((sec, i) => {
                  if (sec.type === 'heading') return <h2 key={i}>{sec.content}</h2>;
                  if (sec.type === 'image') return (
                    <figure key={i} style={{ margin: '28px 0' }}>
                      <img src={sec.src} alt={sec.caption || ''} style={{ width: '100%', borderRadius: 12 }} />
                      {sec.caption && <figcaption style={{ textAlign: 'center', color: 'hsl(var(--muted-foreground))', fontSize: 12, marginTop: 8 }}>{sec.caption}</figcaption>}
                    </figure>
                  );
                  return <div key={i} dangerouslySetInnerHTML={{ __html: sec.content }} />;
                })}
              </div>
              {editing.tags.length > 0 && (
                <div className="project-skills" style={{ marginTop: 32, paddingTop: 20, borderTop: '1px solid rgba(147,173,190,.16)' }}>
                  <span className="project-skills-label">Tags:</span>
                  {editing.tags.map(t => <span key={t} className="project-skill-tag">{t}</span>)}
                </div>
              )}
            </article>
          </div>
        )}
      </div>
    </div>
  );
}
