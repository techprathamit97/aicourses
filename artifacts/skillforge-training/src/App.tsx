import { useEffect, useMemo, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ArrowRight, Check, ChevronDown, ChevronRight, Clipboard, Code2, Database, ExternalLink, Menu, MessageCircle, Search, Sparkles, Target, Terminal, X, Zap } from 'lucide-react';
import { Link, Route, Switch, useLocation, useParams, Router as WouterRouter } from 'wouter';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { fetchSanityPost, fetchSanityPosts, formatPostDate, getFallbackPosts, renderPortableTextBlocks, sanityConfigured, type SanityPost } from '@/lib/sanity';

const queryClient = new QueryClient();
const fallbackPosts = getFallbackPosts();

type Course = { id: string; title: string; summary: string; level: string; time: string; icon: ReactNode; family: 'AI & Automation' | 'Data & Cloud' };
const courses: Course[] = [
  { id: 'prompt-systems', title: 'Prompt systems for real work', summary: 'Design reliable AI workflows that turn messy briefs into repeatable outputs.', level: 'Starter', time: '4 weeks', icon: <Sparkles size={16} />, family: 'AI & Automation' },
  { id: 'automation-ops', title: 'Automation ops lab', summary: 'Connect tools, APIs, and human judgment into automations your team can trust.', level: 'Builder', time: '6 weeks', icon: <Zap size={16} />, family: 'AI & Automation' },
  { id: 'ai-product', title: 'AI product thinking', summary: 'Scope useful AI products, test the risk, and communicate the trade-offs.', level: 'Strategist', time: '5 weeks', icon: <Target size={16} />, family: 'AI & Automation' },
  { id: 'analytics-foundations', title: 'Analytics foundations', summary: 'From raw tables to decisions: SQL, metrics, and the story in between.', level: 'Starter', time: '5 weeks', icon: <Database size={16} />, family: 'Data & Cloud' },
  { id: 'cloud-data-stack', title: 'The modern data stack', summary: 'Learn how cloud warehouses, pipelines, and semantic layers fit together.', level: 'Builder', time: '7 weeks', icon: <Code2 size={16} />, family: 'Data & Cloud' },
  { id: 'data-storytelling', title: 'Data storytelling studio', summary: 'Make dashboards that answer a question and give a team its next move.', level: 'Strategist', time: '4 weeks', icon: <Terminal size={16} />, family: 'Data & Cloud' },
];

const articleBody: Record<string, Array<{ heading?: string; text: string; list?: string[] }>> = {
  'the-ai-workflow-audit': [
    { text: 'The most useful AI project is often hiding in the work you already do. Before choosing a model or collecting tools, trace a week of your real workflow and look for the handoffs that drain attention.' },
    { heading: 'Start with friction, not features', text: 'Write down the work that is repeated, delayed, or checked twice. A good first automation is usually narrow: a weekly brief, a triage queue, a research pass. Narrow gives you a clean before-and-after.' },
    { heading: 'Use a three-part test', text: 'Score a candidate workflow against frequency, structure, and consequence. High-frequency, structured work with a low cost of error is a strong place to begin.', list: ['How often does this happen?', 'How much of the input follows a pattern?', 'What is the safe human checkpoint?'] },
    { heading: 'Ship the small version', text: 'Your first version should have one trigger, one useful output, and one person who can say “not yet”. Measure time returned to the team before you add another integration.' },
  ],
  'portfolio-that-gets-reviewed': [
    { text: 'A portfolio is not a museum of finished work. It is a short argument: I saw a meaningful problem, made sensible choices, and can explain what happened.' },
    { heading: 'Show the decision trail', text: 'Give every project a one-line brief, a snapshot of the starting point, and three decisions you made. This turns a polished artifact into evidence of how you think.' },
    { heading: 'Make impact legible', text: 'Use an honest measure: minutes saved per week, questions answered, or the number of manual steps removed. Specific context makes modest results credible.' },
  ],
  'data-stack-without-the-sprawl': [
    { text: 'A modern data team can feel like a list of products to memorize. It is more useful to understand the movement of information: collect it, store it, shape it, and put it in front of a decision.' },
    { heading: 'Learn the shape before the brand', text: 'The names will change. The concepts endure. Start with tables, keys, grain, joins, and the difference between a metric and a dimension.' },
    { heading: 'Build one thin path', text: 'Take one small dataset through a warehouse, a transformation, and a clear decision view. A thin, complete path teaches more than ten disconnected tutorials.' },
  ],
  'prompting-is-a-product-skill': [
    { text: 'Prompting becomes durable when it is treated like product design. The goal is not a clever sentence; it is a useful interaction that another person can repeat.' },
    { heading: 'Name the decision', text: 'Before writing a prompt, decide what the output will help someone choose, approve, or change. Then specify the source material and the shape of a good answer.' },
    { heading: 'Give feedback a home', text: 'Save the examples that failed, write down why, and improve the instruction. A small feedback set is the beginning of a team skill.' },
  ],
};

function Meta({ title, description, path, type = 'website' }: { title: string; description: string; path: string; type?: string }) {
  useEffect(() => {
    const fullTitle = `${title} · aicourse.cloud`;
    document.title = fullTitle;
    const tags: Record<string, string> = { description, 'og:title': fullTitle, 'og:description': description, 'og:type': type, 'og:url': `${window.location.origin}${path}`, 'twitter:card': 'summary_large_image', 'twitter:title': fullTitle, 'twitter:description': description };
    Object.entries(tags).forEach(([name, content]) => {
      const selector = name.startsWith('og:') || name.startsWith('twitter:') ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let tag = document.head.querySelector(selector) as HTMLMetaElement | null;
      if (!tag) { tag = document.createElement('meta'); tag.setAttribute(name.startsWith('og:') || name.startsWith('twitter:') ? 'property' : 'name', name); document.head.appendChild(tag); }
      tag.content = content;
    });
    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = `${window.location.origin}${path}`;
    let structured = document.head.querySelector('script[data-seo-jsonld]') as HTMLScriptElement | null;
    if (!structured) { structured = document.createElement('script'); structured.type = 'application/ld+json'; structured.setAttribute('data-seo-jsonld', 'true'); document.head.appendChild(structured); }
    structured.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': type === 'article' ? 'Article' : 'WebSite', name: fullTitle, description, url: `${window.location.origin}${path}`, publisher: { '@type': 'Organization', name: 'aicourse.cloud' } });
  }, [description, path, title, type]);
  return null;
}

function ScrollManager() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);
  return null;
}

function Brand() {
  return <Link href="/" className="brand" data-testid="link-brand"><span className="brand-mark">ac</span><span className="brand-label">aicourse<span>.cloud</span></span></Link>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  useEffect(() => setOpen(false), [location]);
  const isCurrent = (path: string) => location === path || (path !== '/' && location.startsWith(path));
  return <header className="site-header">
    <div className="container nav">
      <Brand />
      <nav className="nav-links" aria-label="Primary navigation">
        <div className="nav-group"><Link href="/courses/ai" className="nav-link" aria-current={isCurrent('/courses/ai') ? 'page' : undefined} data-testid="link-nav-ai">AI Courses <ChevronDown size={13} /></Link><div className="nav-dropdown"><Link href="/courses/ai" data-testid="link-dropdown-ai"><strong>AI & automation</strong><small>Build leverage into your work.</small></Link><Link href="/courses/ai#path" data-testid="link-dropdown-ai-path"><strong>Learning path</strong><small>Start with the right level.</small></Link></div></div>
        <div className="nav-group"><Link href="/courses/data" className="nav-link" aria-current={isCurrent('/courses/data') ? 'page' : undefined} data-testid="link-nav-data">Data + Cloud <ChevronDown size={13} /></Link><div className="nav-dropdown"><Link href="/courses/data" data-testid="link-dropdown-data"><strong>Data & cloud</strong><small>Think clearly with modern data.</small></Link><Link href="/courses/data#path" data-testid="link-dropdown-data-path"><strong>Cloud foundations</strong><small>Learn the system, not the buzzwords.</small></Link></div></div>
        <Link href="/about" className="nav-link" aria-current={isCurrent('/about') ? 'page' : undefined} data-testid="link-nav-about">Why us</Link>
        <Link href="/blog" className="nav-link" aria-current={isCurrent('/blog') ? 'page' : undefined} data-testid="link-nav-blog">Field notes</Link>
      </nav>
      <div className="nav-actions"><Link href="/contact" className="button button-primary button-small" data-testid="link-nav-contact">Talk to us <ArrowRight size={14} /></Link><button type="button" className="mobile-menu-btn" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)} data-testid="button-mobile-menu">{open ? <X size={18} /> : <Menu size={18} />}</button></div>
    </div>
    {open && <nav className="mobile-nav container" aria-label="Mobile navigation"><Link href="/courses/ai" data-testid="link-mobile-ai">AI Courses</Link><Link href="/courses/data" data-testid="link-mobile-data">Data + Cloud</Link><Link href="/about" data-testid="link-mobile-about">Why us</Link><Link href="/blog" data-testid="link-mobile-blog">Field notes</Link><Link href="/contact" data-testid="link-mobile-contact">Start a conversation</Link></nav>}
  </header>;
}

function Footer() {
  return <footer className="site-footer"><div className="container footer-grid"><div><Brand /><p>A focused launchpad for the people building what work becomes next.</p></div><div><h3>Explore</h3><div className="footer-links"><Link href="/courses/ai" data-testid="link-footer-ai">AI & automation</Link><Link href="/courses/data" data-testid="link-footer-data">Data & cloud</Link><Link href="/about" data-testid="link-footer-about">Our approach</Link></div></div><div><h3>Keep learning</h3><div className="footer-links"><Link href="/blog" data-testid="link-footer-blog">Field notes</Link><Link href="/contact" data-testid="link-footer-contact">Book a conversation</Link><a href="mailto:hello@aicourse.cloud" data-testid="link-footer-email">hello@aicourse.cloud</a></div></div></div><div className="container footer-bottom"><span>© 2025 aicourse.cloud</span><span>Built for the curious and practical.</span></div></footer>;
}

function Shell({ children }: { children: ReactNode }) {
  return <div className="site-shell"><div className="noise" /><ScrollManager /><Header /><main>{children}</main><Footer /><Link href="/contact" className="chat-float" aria-label="Start a conversation" data-testid="link-floating-contact"><MessageCircle size={19} /></Link></div>;
}

function HeroArt() {
  return <div className="hero-art reveal delay-2" aria-label="A stylised visualisation of a learning signal" data-testid="visual-hero-signal"><div className="orbit-card"><div className="grid-lines" /><div className="art-label one">SYSTEM / LEARNING_SIGNAL</div><div className="art-label two">BUILD / SHIP / REPEAT</div><div className="art-chip">LIVE PATH 04</div><div className="signal"><span>your<br />next move</span></div></div><div className="float-stat"><strong>+14.6h</strong><small>average weekly leverage found in the first audit</small></div></div>;
}

function CourseCard({ course }: { course: Course }) {
  return <article className="course-card" style={{ '--card-glow': course.family === 'AI & Automation' ? 'rgba(52,232,208,.13)' : 'rgba(255,130,112,.13)' } as CSSProperties} data-testid={`card-course-${course.id}`}><div className="course-top"><span className="course-icon">{course.icon}</span><span className="course-level">{course.level}</span></div><h3>{course.title}</h3><p>{course.summary}</p><div className="course-footer"><span>{course.time}</span><Link href={`/courses/${course.family === 'AI & Automation' ? 'ai' : 'data'}#${course.id}`} data-testid={`link-course-${course.id}`}>View course <ArrowRight size={13} /></Link></div></article>;
}

function Home() {
  return <><Meta title="Career acceleration for the AI economy" description="Aicourse.cloud gives ambitious people a practical path into AI, data, automation, and modern enterprise technology." path="/" /><section className="hero"><div className="container hero-grid"><div className="reveal"><div className="eyebrow">Your next chapter / starts here</div><h1 className="display">Make your <em>move</em> into what’s next.</h1><p className="hero-copy">aicourse.cloud is a focused career accelerator for people who want more than another certificate. Learn the tools, build the proof, and step into work that matters.</p><div className="hero-actions"><Link href="/courses/ai" className="button button-primary" data-testid="link-hero-start">Explore the launchpad <ArrowRight size={16} /></Link><Link href="/about" className="button button-ghost" data-testid="link-hero-story">How we teach</Link></div><div className="hero-note"><span className="pulse-dot" /> Built around practical projects, not passive watching</div></div><HeroArt /></div></section><div className="ticker"><div className="container ticker-row"><span>AI literacy</span><span>Automation craft</span><span>Data fluency</span><span>Cloud confidence</span><span>Career proof</span></div></div><section className="section-tight"><div className="container"><div className="section-header"><div><div className="eyebrow">Signal, not noise</div><h2>A better way to get ready for the work ahead.</h2></div><p className="section-intro">The technology changes quickly. The capability to learn, test, and explain your work is what compounds.</p></div><div className="proof-grid"><div className="proof-item"><strong>01</strong><p>Learn in the order the work actually happens: context, tools, practice, proof.</p></div><div className="proof-item"><strong>3×</strong><p>Three connected tracks for the modern operator: AI, data, and cloud.</p></div><div className="proof-item"><strong>1:1</strong><p>Direct feedback that turns “almost there” into something you can show.</p></div></div></div></section><section className="section" id="courses"><div className="container"><div className="section-header"><div><div className="eyebrow">Start where you are</div><h2>Choose a first course. Build from there.</h2></div><Link href="/courses/ai" className="button button-ghost" data-testid="link-home-catalogue">See all courses <ArrowRight size={15} /></Link></div><div className="course-grid">{courses.slice(0, 3).map((course) => <CourseCard key={course.id} course={course} />)}</div></div></section><section className="section-tight" id="path"><div className="container path-layout"><div className="path-statement"><div className="eyebrow">The launchpad path</div><h2>Curiosity is a start. Momentum is a system.</h2><p className="section-intro">Our learning paths are designed for the gap between “I have seen the tools” and “I can use them to change the work.”</p><Link href="/contact" className="catalog-link" data-testid="link-home-path">Find your starting point <ArrowRight size={14} /></Link></div><div className="path-steps"><div className="path-step"><span className="step-number">01 / ORIENT</span><div><h3>See the system</h3><p>Build a clear mental model of AI, data, and cloud without the jargon fog.</p></div><ChevronRight size={17} className="muted" /></div><div className="path-step"><span className="step-number">02 / PRACTICE</span><div><h3>Make useful things</h3><p>Work through briefs that look like the work: imperfect context, real constraints, visible choices.</p></div><ChevronRight size={17} className="muted" /></div><div className="path-step"><span className="step-number">03 / PROVE</span><div><h3>Carry the evidence</h3><p>Leave with a portfolio story, sharper language, and a next move you can defend.</p></div><ChevronRight size={17} className="muted" /></div></div></div></section><section className="section testimonial-band"><div className="container testimonial"><div><div className="eyebrow">Learner signal</div><p className="muted">Not a shortcut. A clearer route.</p></div><div><div className="quote-mark">“</div><p className="quote">I stopped collecting tutorials and started making decisions. That changed the kind of roles I felt ready to apply for.</p><div className="person"><span className="avatar">NR</span><div><strong>Nadia Reyes</strong><small>Automation analyst, Manchester</small></div></div></div></div></section><section className="section"><div className="container"><div className="section-header"><div><div className="eyebrow">From the field notes</div><h2>Useful thoughts for your next move.</h2></div><Link href="/blog" className="button button-ghost" data-testid="link-home-blog">Read all notes <ArrowRight size={15} /></Link></div><div className="blog-grid"><Link href={`/blog/${fallbackPosts[0].slug}`} className="article-card featured" data-testid="card-home-article-featured"><span className="article-tag">{fallbackPosts[0].category}</span><h3>{fallbackPosts[0].title}</h3><p>{fallbackPosts[0].excerpt}</p><div className="article-meta"><span>{formatPostDate(fallbackPosts[0].publishedAt)}</span><span>{fallbackPosts[0].readTime} <ArrowRight size={13} /></span></div></Link><Link href={`/blog/${fallbackPosts[1].slug}`} className="article-card" data-testid="card-home-article-second"><span className="article-tag">{fallbackPosts[1].category}</span><h3>{fallbackPosts[1].title}</h3><p>{fallbackPosts[1].excerpt}</p><div className="article-meta"><span>{formatPostDate(fallbackPosts[1].publishedAt)}</span><span>Read note <ArrowRight size={13} /></span></div></Link></div></div></section><section className="section-tight"><div className="container"><div className="cta-panel"><div className="eyebrow">Your move, made practical</div><h2>Bring us the question you keep circling.</h2><p>Tell us where you are and what you want to change. We’ll help you find the shortest honest path forward.</p><div className="hero-actions"><Link href="/contact" className="button button-coral" data-testid="link-home-cta">Start a conversation <ArrowRight size={15} /></Link></div></div></div></section></>;
}

function About() {
  return <><Meta title="Why aicourse.cloud exists" description="Meet the people and teaching philosophy behind aicourse.cloud, a practical career accelerator for modern technology." path="/about" /><section className="page-hero"><div className="container"><div className="eyebrow">The thinking behind the work</div><h1>Useful confidence, built in public.</h1><p>We started aicourse.cloud because the distance between “interested in AI” and “ready to use it at work” was being filled with too much noise, too little feedback, and certificates that did not tell the whole story.</p></div></section><section className="section"><div className="container about-grid"><div className="about-copy"><div className="eyebrow">Our thesis</div><h2>Technology changes. Good judgment travels.</h2><p>We teach the durable layer underneath the tools: asking a sharper question, understanding a system, making a small test, and explaining what the result means.</p><p>That is how curiosity turns into leverage — and how learning starts to look like a career move.</p></div><div className="principle-list"><div className="principle"><span>01</span><div><h3>Practice before polish</h3><p>Real briefs are slightly messy. Learning should prepare you for that, not hide it.</p></div></div><div className="principle"><span>02</span><div><h3>Explain every choice</h3><p>Tool fluency matters. So does being able to say why you chose it and what you would change.</p></div></div><div className="principle"><span>03</span><div><h3>Leave with proof</h3><p>Every pathway ends with work you can show, talk about, and build on.</p></div></div><div className="principle"><span>04</span><div><h3>Keep the human in it</h3><p>Automation should return attention to people, not remove care from the system.</p></div></div></div></div></section><section className="section-tight testimonial-band"><div className="container"><div className="section-header"><div><div className="eyebrow">People behind the practice</div><h2>Teachers who have done the work.</h2></div><p className="section-intro">A small, senior group of operators, analysts, and builders. No anonymous content mill.</p></div><div className="team-grid"><div className="team-card"><div className="team-avatar">MC</div><h3>Maya Chen</h3><small>AI systems lead</small><p>Former product operator. Teaches prompts as systems, not magic words.</p></div><div className="team-card"><div className="team-avatar">DO</div><h3>Drew Okafor</h3><small>Data practice coach</small><p>Analytics leader who helps people see the decision inside the dashboard.</p></div><div className="team-card"><div className="team-avatar">LS</div><h3>Leena Shah</h3><small>Cloud & career mentor</small><p>Platform builder and thoughtful guide to making technical work legible.</p></div></div></div></section><section className="section"><div className="container"><div className="cta-panel"><div className="eyebrow">Ready when you are</div><h2>Let’s make the next step less abstract.</h2><p>Bring your context. We’ll bring a useful question and a clear place to start.</p><Link href="/contact" className="button button-primary" data-testid="link-about-cta">Talk with the team <ArrowRight size={15} /></Link></div></div></section></>;
}

function Catalogue({ family }: { family: 'AI & Automation' | 'Data & Cloud' }) {
  const [level, setLevel] = useState('All levels');
  const filtered = courses.filter((course) => course.family === family && (level === 'All levels' || course.level === level));
  const isAi = family === 'AI & Automation';
  return <><Meta title={`${family} courses`} description={`Practical ${family.toLowerCase()} courses for people building their next career chapter.`} path={isAi ? '/courses/ai' : '/courses/data'} /><section className="page-hero"><div className="container"><div className="eyebrow">{isAi ? 'Track 01 / leverage' : 'Track 02 / clarity'}</div><h1>{isAi ? 'Use AI to make better work.' : 'Make data make sense.'}</h1><p>{isAi ? 'Learn the thinking, tooling, and guardrails behind useful AI and automation — then turn it into proof you can carry into a role.' : 'Build the fluency to move from raw information to a clear decision, across analytics, cloud, and the systems connecting them.'}</p></div></section><section className="section" id="path"><div className="container"><div className="section-header"><div><div className="eyebrow">Course catalogue</div><h2>Pick the edge you need next.</h2></div><p className="section-intro">Short, focused courses. A clear brief. Feedback from a person who has shipped it before.</p></div><div className="filter-row" role="group" aria-label="Filter courses by level">{['All levels', 'Starter', 'Builder', 'Strategist'].map((item) => <button type="button" className={`filter-button ${level === item ? 'active' : ''}`} onClick={() => setLevel(item)} key={item} data-testid={`button-filter-${item.toLowerCase().replace(' ', '-')}`}>{item}</button>)}</div><div className="catalog-grid">{filtered.map((course, index) => <article className="catalog-card" id={course.id} key={course.id} data-testid={`card-catalog-${course.id}`}><div className="catalog-index">0{index + 1}</div><div><h3>{course.title}</h3><p>{course.summary}</p><div className="catalog-info"><span>{course.level}</span><span>{course.time}</span></div><Link href="/contact" className="catalog-link" data-testid={`link-enquire-${course.id}`}>Ask about this course <ArrowRight size={14} /></Link></div></article>)}</div>{filtered.length === 0 && <div className="blog-empty">No courses at this level yet. Try another starting point.</div>}</div></section><section className="section-tight"><div className="container cta-panel"><div className="eyebrow">Not sure where to start?</div><h2>We can place you in the right room.</h2><p>Share what you do today and what you want to be trusted with next.</p><Link href="/contact" className="button button-coral" data-testid="link-catalogue-cta">Find my starting point <ArrowRight size={15} /></Link></div></section></>;
}

function BlogCard({ post }: { post: SanityPost }) {
  return <Link href={`/blog/${post.slug}`} className="blog-card" data-testid={`card-blog-${post.slug}`}><span className="article-tag">{post.category}</span><h2>{post.title}</h2><p>{post.excerpt}</p><div className="article-meta"><span>{formatPostDate(post.publishedAt)}</span><span>{post.readTime} <ArrowRight size={13} /></span></div></Link>;
}

function Blog() {
  const [posts, setPosts] = useState<SanityPost[]>(fallbackPosts);
  const [status, setStatus] = useState<'loading' | 'sanity' | 'fallback' | 'error'>('loading');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All notes');
  useEffect(() => {
    let active = true;
    fetchSanityPosts().then((remote) => { if (!active) return; setPosts(remote.length ? remote : fallbackPosts); setStatus(remote.length ? 'sanity' : 'fallback'); }).catch(() => { if (active) { setPosts(fallbackPosts); setStatus('error'); } });
    return () => { active = false; };
  }, []);
  const categories = useMemo(() => ['All notes', ...Array.from(new Set(posts.map((post) => post.category)))], [posts]);
  const filtered = posts.filter((post) => (category === 'All notes' || post.category === category) && `${post.title} ${post.excerpt}`.toLowerCase().includes(query.toLowerCase()));
  return <><Meta title="Field notes for your next move" description="Practical notes on AI, automation, data, cloud, and making a credible career move." path="/blog" /><section className="page-hero"><div className="container"><div className="eyebrow">Field notes / no hype required</div><h1>Ideas you can use on Monday.</h1><p>Short reads from the people teaching and building in the work. Search a question, find a sharper one.</p></div></section><section className="section"><div className="container"><div className="blog-toolbar"><div className="search-wrap"><Search size={16} /><input type="search" className="text-input" placeholder="Search the notes" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search articles" data-testid="input-blog-search" /></div><select className="select-input" style={{ maxWidth: 190 }} value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter articles by category" data-testid="select-blog-category">{categories.map((item) => <option key={item}>{item}</option>)}</select></div>{status === 'loading' && <div className="status-note" data-testid="status-blog-loading"><span /> Checking the editorial desk…</div>}{status !== 'loading' && <div className="status-note" data-testid="status-blog-source"><span />{status === 'sanity' ? 'Live from the aicourse.cloud editorial desk.' : status === 'error' ? 'Sanity is unavailable right now — showing the local editorial set.' : sanityConfigured ? 'No Sanity posts yet — showing the local editorial set.' : 'Local editorial set — connect Sanity when you are ready.'}</div>}<div className="blog-list">{filtered.map((post) => <BlogCard key={post._id} post={post} />)}</div>{filtered.length === 0 && <div className="blog-empty" data-testid="status-blog-empty">No note matches that search yet. Try a wider question.</div>}</div></section></>;
}

function PortableText({ post }: { post: SanityPost }) {
  const blocks = renderPortableTextBlocks(post.body);
  if (!blocks.length) {
    const body = articleBody[post.slug] || articleBody['the-ai-workflow-audit'];
    return <>{body.map((block, index) => <div key={index}>{block.heading && <h2>{block.heading}</h2>}<p>{block.text}</p>{block.list && <ul>{block.list.map((item) => <li key={item}>{item}</li>)}</ul>}</div>)}</>;
  }
  return <>{blocks.map((block, index) => block.type === 'image' && block.assetUrl ? <img key={index} src={block.assetUrl} alt="" style={{ maxWidth: '100%', borderRadius: 14, margin: '24px 0' }} /> : block.style === 'h2' ? <h2 key={index}>{block.text}</h2> : block.style === 'h3' ? <h3 key={index}>{block.text}</h3> : <p key={index}>{block.text}</p>)}</>;
}

function Article() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<SanityPost>(fallbackPosts.find((item) => item.slug === slug) || fallbackPosts[0]);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!slug || !sanityConfigured) return;
    fetchSanityPost(slug).then((remote) => { if (remote) setPost(remote); }).catch(() => undefined);
  }, [slug]);
  const copyLink = async () => { await navigator.clipboard?.writeText(window.location.href); setCopied(true); window.setTimeout(() => setCopied(false), 1800); };
  const share = () => { if (navigator.share) navigator.share({ title: post.title, url: window.location.href }).catch(() => undefined); else copyLink(); };
  return <><Meta title={post.title} description={post.excerpt} path={`/blog/${post.slug}`} type="article" /><article className="article-page"><div className="eyebrow">{post.category}</div><h1>{post.title}</h1><p className="article-dek">{post.excerpt}</p><div className="article-byline"><span className="avatar">AC</span><span>{post.author} · {formatPostDate(post.publishedAt)} · {post.readTime}</span></div><div className="article-content"><PortableText post={post} /><div className="share-row"><span>Share this note</span><button type="button" className="icon-button" onClick={share} aria-label="Share article" data-testid="button-share-article"><ExternalLink size={15} /></button><button type="button" className="icon-button" onClick={copyLink} aria-label="Copy article link" data-testid="button-copy-article"><Clipboard size={15} /></button>{copied && <span className="muted" data-testid="status-copy-success">Link copied</span>}</div></div><section className="section-tight" style={{ paddingBottom: 0 }}><div className="rule" /><div className="section-header" style={{ margin: '35px 0 20px' }}><div><div className="eyebrow">Keep reading</div><h2 style={{ fontSize: 35 }}>Another useful angle.</h2></div><Link href="/blog" className="button button-ghost" data-testid="link-article-all-notes">All field notes <ArrowRight size={14} /></Link></div><div className="blog-grid"><BlogCard post={fallbackPosts.find((item) => item.slug !== post.slug) || fallbackPosts[0]} /><BlogCard post={fallbackPosts.find((item) => item.slug !== post.slug && item._id !== 'local-2') || fallbackPosts[1]} /></div></section></article></>;
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', goal: '', message: '' });
  const [error, setError] = useState('');
  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); if (!form.name.trim() || !form.email.includes('@') || !form.message.trim()) { setError('Add your name, a valid email, and a little context so we can help.'); return; } setError(''); setSent(true); };
  return <><Meta title="Start a conversation" description="Tell aicourse.cloud where you are and what you want to build next." path="/contact" /><section className="section"><div className="container contact-grid"><div className="contact-details"><div className="eyebrow">Make the next move</div><h2>Bring the question. We’ll find the shape.</h2><p>Not sure which course, level, or direction is right? A short conversation is a good place to start. No hard sell, no technical theatre.</p><div className="detail-list"><div className="detail"><small>Email</small><a href="mailto:hello@aicourse.cloud" data-testid="link-contact-email">hello@aicourse.cloud</a></div><div className="detail"><small>Response window</small><span className="muted">Usually within two working days</span></div><div className="detail"><small>Good for</small><span className="muted">Course fit, team learning, career direction</span></div></div></div><div className="contact-form">{sent ? <div className="success-panel" data-testid="status-contact-success"><div className="success-icon"><Check size={22} /></div><h2>Message received.</h2><p>Thanks, {form.name.split(' ')[0] || 'there'}. We’ll read the context and come back with a useful next step.</p><button type="button" className="button button-ghost" onClick={() => { setSent(false); setForm({ name: '', email: '', goal: '', message: '' }); }} data-testid="button-contact-another">Send another note</button></div> : <form onSubmit={submit} noValidate><div className="eyebrow" style={{ marginBottom: 23 }}>Start with context</div><div className="form-grid"><div className="field"><label htmlFor="name">Your name</label><input id="name" className="text-input" value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="How should we address you?" data-testid="input-contact-name" /></div><div className="field"><label htmlFor="email">Work email</label><input id="email" type="email" className="text-input" value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="you@company.com" data-testid="input-contact-email" /></div><div className="field full"><label htmlFor="goal">What are you exploring?</label><select id="goal" className="select-input" value={form.goal} onChange={(event) => update('goal', event.target.value)} data-testid="select-contact-goal"><option value="">Choose a direction</option><option>AI and automation</option><option>Data and analytics</option><option>Cloud foundations</option><option>Career direction</option><option>Learning for a team</option></select></div><div className="field full"><label htmlFor="message">A little context</label><textarea id="message" className="text-input" value={form.message} onChange={(event) => update('message', event.target.value)} placeholder="What do you do today, and what would you like to be trusted with next?" data-testid="textarea-contact-message" /></div></div>{error && <p className="error-text" role="alert" data-testid="status-contact-error">{error}</p>}<button type="submit" className="button button-primary" data-testid="button-contact-submit">Send the note <ArrowRight size={15} /></button></form>}</div></div></section></>;
}

function NotFound() {
  return <><Meta title="Page not found" description="This page moved on to its next chapter." path="/404" /><section className="section"><div className="container" style={{ textAlign: 'center' }}><div className="eyebrow">404 / wrong turn</div><h1 className="display" style={{ fontSize: 'clamp(65px, 13vw, 150px)', margin: '20px 0' }}>Not here.</h1><p className="muted">The page you were looking for has moved on. Your next move is still waiting.</p><Link href="/" className="button button-primary" style={{ marginTop: 25 }} data-testid="link-not-found-home">Back to the launchpad <ArrowRight size={15} /></Link></div></section></>;
}

function Router() {
  return <Switch><Route path="/" component={Home} /><Route path="/about" component={About} /><Route path="/courses/ai" component={() => <Catalogue family="AI & Automation" />} /><Route path="/courses/data" component={() => <Catalogue family="Data & Cloud" />} /><Route path="/blog" component={Blog} /><Route path="/blog/:slug" component={Article} /><Route path="/contact" component={Contact} /><Route component={NotFound} /></Switch>;
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><Shell><RoutedErrorBoundary><Router /></RoutedErrorBoundary></Shell></WouterRouter><Toaster /></TooltipProvider></QueryClientProvider>;
}

export default App;
