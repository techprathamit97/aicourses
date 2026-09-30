// ── Types ──────────────────────────────────────────────────────────
export type BlogSection =
  | { type: 'heading'; content: string }
  | { type: 'text';    content: string }
  | { type: 'image';   src: string; caption?: string };

export type BlogPost = {
  id:          string;
  slug:        string;
  title:       string;
  excerpt:     string;
  category:    string;
  author:      string;
  publishedAt: string;
  readTime:    string;
  coverImage:  string;
  tags:        string[];
  sections:    BlogSection[];
  published:   boolean;
};

// ── Config from .env ───────────────────────────────────────────────
const SAVE_URL   = import.meta.env.VITE_BLOG_SAVE_URL   as string | undefined;
const SAVE_TOKEN = import.meta.env.VITE_BLOG_SAVE_TOKEN as string | undefined;

// ── Storage keys ───────────────────────────────────────────────────
const DRAFT_KEY  = 'aca_blog_drafts';
const ADMIN_KEY  = 'aca_admin_authed';
const ADMIN_PASSWORD = 'aicourse2025';

// ─────────────────────────────────────────────────────────────────
// PUBLIC BLOG READER
// Reads from /blogs/blogs.json — served from the actual server.
// All users (any device, anywhere) fetch this same file.
// ─────────────────────────────────────────────────────────────────
export async function fetchBlogPosts(): Promise<BlogPost[]> {
  try {
    const res = await fetch('/blogs/blogs.json?_=' + Date.now());
    if (!res.ok) return [];
    const data = (await res.json()) as BlogPost[];
    return data.filter(p => p.published !== false);
  } catch {
    return [];
  }
}

export async function fetchBlogPost(slug: string): Promise<BlogPost | undefined> {
  const all = await fetchBlogPosts();
  return all.find(p => p.slug === slug);
}

// ─────────────────────────────────────────────────────────────────
// ADMIN DRAFT STORE — localStorage (admin device, works offline)
// ─────────────────────────────────────────────────────────────────
export function loadAllPostsForAdmin(): BlogPost[] {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? (JSON.parse(raw) as BlogPost[]) : [];
  } catch {
    return [];
  }
}

function saveDraftsLocally(posts: BlogPost[]): void {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(posts));
  } catch (e) {
    console.warn('blogStore: localStorage write failed', e);
  }
}

// ─────────────────────────────────────────────────────────────────
// PUBLISH TO SERVER
// Sends ALL posts to save_blogs.php which writes blogs.json on the
// BigRock server. Every user on every device sees the update
// immediately — no GitHub, no rebuild, no redeploy needed.
// ─────────────────────────────────────────────────────────────────
export type SaveResult =
  | { ok: true;  count: number }
  | { ok: false; error: string };

export async function saveAllPosts(posts: BlogPost[]): Promise<SaveResult> {
  // Always save drafts locally first (offline safety net)
  saveDraftsLocally(posts);

  const url   = SAVE_URL   || '/blogs/save_blogs.php';
  const token = SAVE_TOKEN || 'AICOURSE_BLOG_SECRET_2025';

  try {
    const res = await fetch(url, {
      method:  'POST',
      headers: {
        'Content-Type':  'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(posts),
    });

    const data = (await res.json()) as { success?: boolean; count?: number; error?: string };

    if (!res.ok || !data.success) {
      return { ok: false, error: data.error || `Server error ${res.status}` };
    }

    return { ok: true, count: data.count ?? 0 };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Network error' };
  }
}

// ── Export blogs.json (offline backup only) ───────────────────────
export function exportBlogsJSON(posts: BlogPost[]): void {
  const published = posts.filter(p => p.published);
  const blob = new Blob([JSON.stringify(published, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a   = document.createElement('a');
  a.href     = url;
  a.download = 'blogs.json';
  a.click();
  URL.revokeObjectURL(url);
}

// ── Utilities ─────────────────────────────────────────────────────
export function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en', {
      month: 'short', day: 'numeric', year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

// ── Admin auth ────────────────────────────────────────────────────
export function adminLogin(password: string): boolean {
  if (password === ADMIN_PASSWORD) {
    localStorage.setItem(ADMIN_KEY, '1');
    return true;
  }
  return false;
}

export function adminLogout(): void {
  localStorage.removeItem(ADMIN_KEY);
}

export function isAdminAuthed(): boolean {
  return localStorage.getItem(ADMIN_KEY) === '1';
}
