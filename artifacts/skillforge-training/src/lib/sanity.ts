export type SanityPost = {
  _id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readTime: string;
  author: string;
  body?: unknown[];
  imageUrl?: string;
};

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID as string | undefined;
const dataset = import.meta.env.VITE_SANITY_DATASET as string | undefined;
const apiVersion = (import.meta.env.VITE_SANITY_API_VERSION as string | undefined) || '2024-01-01';
const useCdn = (import.meta.env.VITE_SANITY_USE_CDN as string | undefined) !== 'false';

export const sanityConfigured = Boolean(projectId && dataset);

const fallbackPosts: SanityPost[] = [
  {
    _id: 'local-1',
    slug: 'the-ai-workflow-audit',
    title: 'The AI workflow audit: find your first 10 hours to automate',
    excerpt: 'A practical lens for spotting repeatable work, choosing the right tools, and making your first automation safe enough to ship.',
    category: 'AI & Automation',
    publishedAt: '2025-02-12',
    readTime: '6 min read',
    author: 'Maya Chen',
  },
  {
    _id: 'local-2',
    slug: 'portfolio-that-gets-reviewed',
    title: 'Build a portfolio that gets reviewed, not just admired',
    excerpt: 'Hiring teams need evidence. Here is how to turn a learning project into a concise proof of judgment and business impact.',
    category: 'Career moves',
    publishedAt: '2025-01-29',
    readTime: '8 min read',
    author: 'Drew Okafor',
  },
  {
    _id: 'local-3',
    slug: 'data-stack-without-the-sprawl',
    title: 'A calmer data stack for your next role',
    excerpt: 'The essential concepts behind modern analytics teams, without the tool-name maze.',
    category: 'Data & Cloud',
    publishedAt: '2025-01-17',
    readTime: '5 min read',
    author: 'Leena Shah',
  },
  {
    _id: 'local-4',
    slug: 'prompting-is-a-product-skill',
    title: 'Prompting is a product skill, not a parlor trick',
    excerpt: 'Good prompts begin with clear decisions, useful constraints, and a feedback loop that a team can repeat.',
    category: 'AI & Automation',
    publishedAt: '2024-12-18',
    readTime: '7 min read',
    author: 'Maya Chen',
  },
];

export const getFallbackPosts = () => fallbackPosts;

function imageUrlFromReference(reference: unknown): string | undefined {
  if (!reference || typeof reference !== 'object') return undefined;
  const asset = (reference as { asset?: { _ref?: string; url?: string } }).asset;
  if (asset?.url) return asset.url;
  if (!asset?._ref || !projectId) return undefined;
  const match = asset._ref.match(/^image-([^-]+)-(?:(\d+x\d+)-)?([a-z0-9]+)$/);
  if (!match) return undefined;
  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${match[1]}.${match[3]}`;
}

const postsQuery = `*[_type == "post"] | order(publishedAt desc) {
  _id,
  "slug": slug.current,
  title,
  "excerpt": coalesce(excerpt, pt::text(body)[0...180]),
  "category": coalesce(category->title, category, "Field notes"),
  publishedAt,
  "readTime": coalesce(readTime, "6 min read"),
  "author": coalesce(author->name, author, "aicourse.cloud"),
  body,
  mainImage
}`;

export async function fetchSanityPosts(): Promise<SanityPost[]> {
  if (!sanityConfigured) return [];
  const host = useCdn ? 'apicdn.sanity.io' : 'api.sanity.io';
  const url = `https://${projectId}.${host}/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(postsQuery)}`;
  const response = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error(`Sanity returned ${response.status}`);
  const payload = (await response.json()) as { result?: Array<SanityPost & { mainImage?: unknown }> };
  return (payload.result || []).map((post) => ({
    ...post,
    imageUrl: imageUrlFromReference(post.mainImage),
  }));
}

export async function fetchSanityPost(slug: string): Promise<SanityPost | undefined> {
  if (!sanityConfigured) return undefined;
  const host = useCdn ? 'apicdn.sanity.io' : 'api.sanity.io';
  const query = `*[_type == "post" && slug.current == $slug][0] {
    _id, "slug": slug.current, title,
    "excerpt": coalesce(excerpt, pt::text(body)[0...180]),
    "category": coalesce(category->title, category, "Field notes"),
    publishedAt, "readTime": coalesce(readTime, "6 min read"),
    "author": coalesce(author->name, author, "aicourse.cloud"), body, mainImage
  }`;
  const url = `https://${projectId}.${host}/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(query)}&$slug=${encodeURIComponent(JSON.stringify(slug))}`;
  const response = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error(`Sanity returned ${response.status}`);
  const payload = (await response.json()) as { result?: SanityPost & { mainImage?: unknown } };
  if (!payload.result) return undefined;
  return { ...payload.result, imageUrl: imageUrlFromReference(payload.result.mainImage) };
}

export function formatPostDate(date: string): string {
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(date));
}

export function renderPortableTextBlocks(body: unknown[] | undefined): Array<{ type: string; text?: string; style?: string; assetUrl?: string }> {
  if (!body?.length) return [];
  return body.flatMap((block) => {
    if (!block || typeof block !== 'object') return [];
    const item = block as { _type?: string; style?: string; children?: Array<{ text?: string }>; asset?: unknown };
    if (item._type === 'image') return [{ type: 'image', assetUrl: imageUrlFromReference(item) }] as Array<{ type: string; text?: string; style?: string; assetUrl?: string }>;
    const text = item.children?.map((child) => child.text || '').join('');
    return text ? [{ type: 'text', text, style: item.style || 'normal', assetUrl: undefined }] : [];
  });
}