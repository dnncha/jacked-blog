import CompareWorkout from '../../components/CompareWorkout'
import DesktopQrHandoff from '../../components/DesktopQrHandoff'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { remark } from 'remark'
import remarkHtml from 'remark-html'
import { relatedToolsForArticle } from '../../tools/toolSeo.mjs'
import { blogAcquisitionForPost, blogAppStoreUrl } from '../blogAcquisition.mjs'
import { allBlogPosts, canonicalBlogPosts, canonicalBlogSlug, findBlogPost, legacyBlogSlugs } from '../posts'

const ARTICLE_COPY_VERSION = 'article_intent_promise_v1'

function isValidDate(value) {
  return Boolean(value && !Number.isNaN(new Date(value).getTime()))
}

function fallbackDateForSlug(slug) {
  const match = String(slug || '').match(/20\d{2}/)
  return match ? `${match[0]}-01-01` : '2025-01-01'
}

function metaDescription(value) {
  const text = String(value || '').replace(/\s+/g, ' ').trim()
  if (text.length <= 160) return text
  const candidate = text.slice(0, 155).trim()
  const sentenceEnd = candidate.lastIndexOf('. ')
  if (sentenceEnd >= 100) return candidate.slice(0, sentenceEnd + 1)
  return `${candidate.slice(0, candidate.lastIndexOf(' ')).trim()}…`
}

function seoTitle(value) {
  const MAX_CORE = 49
  const text = String(value || '').replace(/\s+/g, ' ').trim()
  if (text.length <= MAX_CORE) return text
  const shortened = text
    .replace(/^The definitive guide to\s+/i, '')
    .replace(/^The complete guide to\s+/i, '')
    .replace(/^Everything you need to know about\s+/i, '')
    .replace(/\s*\(20\d{2}\)\s*/g, ' ')
    .replace(/\s+in 20\d{2}$/i, '')
    .replace(/:\s+the complete guide$/i, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (shortened.length <= MAX_CORE) return shortened
  const colon = shortened.indexOf(': ')
  if (colon >= 20 && colon <= MAX_CORE) return shortened.slice(0, colon).trim()
  const dash = shortened.indexOf(' - ')
  if (dash >= 20 && dash <= MAX_CORE) return shortened.slice(0, dash).trim()
  const words = shortened.slice(0, MAX_CORE + 1).replace(/\s+\S*$/, '').trim().split(/\s+/)
  const trailingStopWords = new Set(['a', 'an', 'and', 'for', 'from', 'how', 'in', 'of', 'on', 'or', 'the', 'to', 'vs', 'vs.', 'why', 'with'])
  while (words.length > 3 && trailingStopWords.has(words[words.length - 1].toLowerCase().replace(/[^a-z.]/g, ''))) {
    words.pop()
  }
  return words.join(' ').replace(/[:,\-–]+$/, '').trim()
}

function metaKeywords(value) {
  if (Array.isArray(value)) {
    return value.map(item => String(item).trim()).filter(Boolean)
  }

  return String(value || '')
    .split(',')
    .map(item => item.trim())
    .filter(Boolean)
}

function entityList(value) {
  return metaKeywords(value)
}

function rankingItems(value) {
  return String(value || '')
    .split(';')
    .map(item => {
      const [name = '', bestFor = '', tradeoff = ''] = item.split('|').map(part => part.trim())
      return name && bestFor ? { name, bestFor, tradeoff } : null
    })
    .filter(Boolean)
}

function formatDate(value) {
  if (!isValidDate(value)) return null
  return new Intl.DateTimeFormat('en', { month: 'long', day: 'numeric', year: 'numeric' }).format(new Date(value))
}

function readingTime(markdown) {
  const words = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.ceil(words / 220))
}

function slugifyHeading(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'section'
}

function extractHeadings(markdown) {
  const seen = new Map()
  return normalizeMarkdown(markdown)
    .replace(/```[\s\S]*?```/g, '')
    .split('\n')
    .map(line => {
      const match = line.match(/^(#{2,3})\s+(.+)$/)
      if (!match) return null
      const depth = match[1].length
      const text = match[2]
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/[*_`]/g, '')
        .trim()
      const base = slugifyHeading(text)
      const count = seen.get(base) || 0
      seen.set(base, count + 1)
      return {
        id: count ? `${base}-${count + 1}` : base,
        text,
        depth,
      }
    })
    .filter(Boolean)
    .slice(0, 14)
}

function addHeadingIds(html) {
  const seen = new Map()
  return html.replace(/<h([23])>(.*?)<\/h\1>/g, (match, depth, inner) => {
    const text = inner.replace(/<[^>]+>/g, '').trim()
    const base = slugifyHeading(text)
    const count = seen.get(base) || 0
    seen.set(base, count + 1)
    const id = count ? `${base}-${count + 1}` : base
    return `<h${depth} id="${id}">${inner}</h${depth}>`
  })
}

function diagramBlock(title, body) {
  return `
<div class="diagram callout-diagram">
  <h4>${title}</h4>
  <p>${body}</p>
</div>
`
}

function normalizeMarkdown(content, { inlineCta = '' } = {}) {
  return content
    .replace(/^\s*# .+\n\n?/, '')
    .replace(/\{\{hormone-cascade\}\}/g, diagramBlock('Hormonal response cascade', 'Training stress, recovery, nutrition, and sleep interact over time. Treat hormones as context, not a single switch for muscle growth.'))
    .replace(/\{\{recovery-pyramid\}\}/g, diagramBlock('Recovery priority pyramid', 'Sleep, calories, protein, and sensible training load usually matter more than recovery gadgets or supplement tweaks.'))
    .replace(/\{\{mps-timeline\}\}/g, diagramBlock('Muscle protein synthesis timeline', 'Resistance training raises the signal for muscle repair and growth, but the practical goal is still repeatable high-quality training plus enough protein.'))
    .replace(/\{\{stress-balance\}\}/g, diagramBlock('Stress and adaptation balance', 'A useful program applies enough stress to adapt, then manages fatigue so performance can recover and progress can continue.'))
    .replace(/\{\{surpass-inline-cta\}\}/g, inlineCta)
    .replace(/\{\{[^}]+\}\}/g, '')
}

async function parseContent(content, inlineCta = '') {
  const mermaidBlocks = []
  let mermaidIndex = 0

  const contentWithMarkers = normalizeMarkdown(content, { inlineCta }).replace(/```mermaid\n([\s\S]*?)```/g, (match, code) => {
    const index = mermaidIndex++
    const encoded = Buffer.from(code.trim()).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
    mermaidBlocks.push(encoded)
    return `<<MERMAID-IMG-${index}>>`
  })

  const withDiagrams = contentWithMarkers.replace(/<<MERMAID-IMG-(\d+)>>/g, (match, index) => {
    const encoded = mermaidBlocks[index]
    return `<img src="https://mermaid.ink/img/${encoded}" alt="Training concept diagram for this article" class="mermaid-diagram" loading="lazy" />`
  })

  const html = String(await remark().use(remarkHtml, { sanitize: false }).process(withDiagrams))
  return addHeadingIds(html.replace(/href="\/blog\/([a-z0-9-]+)\/?(?=["?#])/g, (_, slug) => `href="/blog/${canonicalBlogSlug(slug)}/`))
}

function getPost(slug) {
  const source = findBlogPost(slug)
  if (!source) return null

  return {
    slug,
    canonicalSlug: canonicalBlogSlug(slug),
    title: source.title,
    excerpt: source.excerpt,
    date: isValidDate(source.date) ? source.date : '',
    updatedAt: isValidDate(source.updatedAt) ? source.updatedAt : '',
    category: source.category,
    keywords: metaKeywords(source.keywords),
    entities: entityList(source.entities),
    rankingItems: rankingItems(source.rankingItems),
    content: source.content,
  }
}

function getPosts() {
  return canonicalBlogPosts
    .map(source => {
      const { slug } = source
      const post = getPost(slug)
      return {
        slug,
        title: post?.title || '',
        date: post?.date || fallbackDateForSlug(slug),
        category: post?.category || 'General',
        excerpt: post?.excerpt || '',
      }
    })
    .sort((a, b) => {
      const ad = isValidDate(a.date) ? new Date(a.date).getTime() : 0
      const bd = isValidDate(b.date) ? new Date(b.date).getTime() : 0
      return bd - ad || a.title.localeCompare(b.title)
    })
}

function relatedPosts(posts, currentSlug, currentTitle, currentExcerpt, currentCategory) {
  const terms = new Set(
    `${currentTitle || ''} ${currentExcerpt || ''}`
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter(w => w.length > 3)
  )

  return posts
    .filter(p => p.slug !== currentSlug)
    .map(p => {
      const hay = `${p.title || ''} ${p.excerpt || ''}`.toLowerCase()
      let overlap = 0
      for (const t of terms) {
        if (hay.includes(t)) overlap++
      }
      const categoryBoost = p.category === currentCategory ? 4 : 0
      return { ...p, _score: overlap + categoryBoost }
    })
    .sort((a, b) => b._score - a._score || a.title.localeCompare(b.title))
    .slice(0, 4)
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()
  const canonicalSlug = post.canonicalSlug
  const publishedTime = isValidDate(post.date) ? post.date : undefined
  const description = metaDescription(post.excerpt)

  return {
    title: seoTitle(post.title),
    description,
    ...(slug !== canonicalSlug ? { robots: { index: false, follow: true } } : {}),
    ...(post.keywords.length ? { keywords: post.keywords } : {}),
    alternates: {
      canonical: `https://jacked.coach/blog/${canonicalSlug}/`,
    },
    ...(post.category ? { other: { 'article:section': post.category } } : {}),
    openGraph: {
      title: seoTitle(post.title),
      description,
      type: 'article',
      url: `https://jacked.coach/blog/${canonicalSlug}/`,
      publishedTime,
      ...(isValidDate(post.updatedAt) ? { modifiedTime: post.updatedAt } : {}),
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: `${post.title} | Surpass`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle(post.title),
      description,
      images: ['/og-image.png'],
    },
  }
}

export async function generateStaticParams() {
  return [
    ...allBlogPosts.map(post => ({ slug: post.slug })),
    ...Object.keys(legacyBlogSlugs).map(slug => ({ slug })),
  ]
}

export default async function BlogPost({ params }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()
  const canonicalSlug = post.canonicalSlug
  const headings = extractHeadings(post.content)
  const allPosts = relatedPosts(getPosts(), canonicalSlug, post.title, post.excerpt, post.category)
  const shareUrl = `https://jacked.coach/blog/${canonicalSlug}/`
  const shareText = encodeURIComponent(post.title)
  const displayDate = formatDate(post.date)
  const displayUpdatedDate = formatDate(post.updatedAt)
  const minutesToRead = readingTime(post.content)
  const wordCount = post.content.split(/\s+/).filter(Boolean).length
  const publishedDate = isValidDate(post.date) ? post.date : undefined
  const modifiedDate = isValidDate(post.updatedAt) ? post.updatedAt : undefined
  const articleTools = relatedToolsForArticle(post, 4)
  const acquisition = blogAcquisitionForPost(post)
  const appStoreUrl = blogAppStoreUrl(post)
  const inlineCta = `
<div class="article-inline-cta">
  <p class="article-inline-cta-eyebrow">${acquisition.label}</p>
  <h2>${acquisition.headline}</h2>
  <p>${acquisition.copy}</p>
  <a href="${appStoreUrl}" target="_blank" rel="noopener noreferrer" data-global-cta="${acquisition.campaign}_inline" data-app-store-placement="${acquisition.campaign}_inline" data-experiment="article_inline_cta" data-experiment-variant="outcome_v1" data-copy-version="${ARTICLE_COPY_VERSION}">Start free on iPhone</a>
</div>
`
  const content = await parseContent(post.content, inlineCta)
  const rankedAlternatives = post.rankingItems.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    description: [item.bestFor, item.tradeoff ? `Tradeoff: ${item.tradeoff}` : ''].filter(Boolean).join('. '),
  }))

  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jacked.coach/' },
    { '@type': 'ListItem', position: 2, name: 'Training Library', item: 'https://jacked.coach/blog/' },
    { '@type': 'ListItem', position: 3, name: post.title, item: shareUrl },
  ]
  const jsonLd = JSON.parse(JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${shareUrl}#webpage`,
        url: shareUrl,
        name: seoTitle(post.title),
        description: metaDescription(post.excerpt),
        breadcrumb: { '@id': `${shareUrl}#breadcrumb` },
      },
      {
        '@type': 'BlogPosting',
        '@id': `${shareUrl}#article`,
        mainEntityOfPage: { '@id': `${shareUrl}#webpage` },
        headline: seoTitle(post.title),
        description: metaDescription(post.excerpt),
        datePublished: publishedDate,
        ...(modifiedDate ? { dateModified: modifiedDate } : {}),
        isAccessibleForFree: true,
        wordCount,
        articleSection: post.category,
        about: ['hypertrophy training', 'progressive overload', 'workout tracking', post.category].filter(Boolean),
        author: {
          '@type': 'Organization',
          name: 'Surpass',
          url: 'https://jacked.coach/about/',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Surpass',
          logo: {
            '@type': 'ImageObject',
            url: 'https://jacked.coach/icon-512.png',
          },
        },
        image: 'https://jacked.coach/og-image.png',
        mentions: [
          ...post.entities.map(entity => ({
            '@type': 'Thing',
            name: entity,
          })),
          ...articleTools.map(tool => ({
            '@type': 'WebApplication',
            name: tool.name,
            url: `https://jacked.coach/tools/${tool.slug}/`,
            applicationCategory: 'HealthApplication',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          })),
        ],
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${shareUrl}#breadcrumb`,
        itemListElement: breadcrumbItems,
      },
      rankedAlternatives.length > 0 ? {
        '@type': 'ItemList',
        '@id': `${shareUrl}#ranked-alternatives`,
        name: `Best ${post.title}`,
        itemListOrder: 'https://schema.org/ItemListOrderAscending',
        numberOfItems: rankedAlternatives.length,
        itemListElement: rankedAlternatives,
      } : null,
    ].filter(Boolean),
  }))

  return (
    <div style={{ maxWidth: '760px', margin: '0 auto', padding: '2.25rem 1rem 4rem', background: 'var(--void, #08090c)', minHeight: '100vh', color: 'var(--bone, #f4f6f9)' }}>
      {slug !== canonicalSlug ? (
        <>
          <meta httpEquiv="refresh" content={`0;url=/blog/${canonicalSlug}/`} />
          <p style={{ margin: '0 0 1.5rem', padding: '0.85rem 1rem', border: '1px solid #2A2E38', borderRadius: '10px', color: '#FFD60A', background: '#12141A' }}>
            This article has moved to its current Surpass address. <a href={`/blog/${canonicalSlug}/`}>Continue to the updated guide</a>.
          </p>
        </>
      ) : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <style>{`
        body { background: var(--void, #08090c) !important; }
        .diagram {
          margin: 2rem 0;
          padding: 1.2rem 1.35rem;
          background: #12141A;
          border-radius: 12px;
          border: 1px solid #2A2E38;
        }
        .diagram h4 {
          margin: 0 0 0.5rem 0;
          font-size: 1.05rem;
          color: #FFD60A;
          font-weight: 700;
        }
        .diagram p {
          margin: 0;
          color: #A8B3C2;
          line-height: 1.65;
        }
        .mermaid-diagram {
          max-width: 100%;
          height: auto;
          display: block;
          margin: 2rem auto;
          border-radius: 8px;
        }
        article h2 {
          color: #F2F4F8;
          font-weight: 750;
          margin-top: 2.75rem;
          border-left: 3px solid #FFD60A;
          padding-left: 1rem;
          line-height: 1.25;
        }
        article h3 {
          color: #F2F4F8;
          font-weight: 700;
          margin-top: 2rem;
        }
        article p {
          color: #A8B3C2 !important;
          line-height: 1.82;
        }
        article a {
          color: #FFD60A;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        article strong {
          color: #F2F4F8;
        }
        article ul, article ol {
          color: #A8B3C2;
          padding-left: 1.5rem;
          margin: 1.1rem 0;
        }
        article li {
          color: #A8B3C2;
          margin-bottom: 0.55rem;
          line-height: 1.65;
        }
        article blockquote {
          border-left: 3px solid #FFD60A;
          padding-left: 1rem;
          margin-left: 0;
          color: #A8B3C2;
          font-style: italic;
        }
        article code {
          background: #1A1D24;
          padding: 0.2rem 0.4rem;
          border-radius: 4px;
          font-size: 0.9em;
        }
        article pre {
          background: #12141A;
          border: 1px solid #2A2E38;
          padding: 1rem;
          border-radius: 8px;
          overflow-x: auto;
        }
        article table {
          width: 100%;
          border-collapse: collapse;
          margin: 1.5rem 0;
        }
        article th, article td {
          border: 1px solid #2A2E38;
          padding: 0.75rem;
          text-align: left;
        }
        article th {
          background: #1A1D24;
          font-weight: 650;
        }
        article img {
          max-width: 100%;
          border-radius: 8px;
          margin: 1rem 0;
        }
        .article-meta {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-top: 1rem;
        }
        .article-meta span {
          border: 1px solid var(--hairline-strong, rgba(255, 255, 255, 0.14));
          border-radius: 999px;
          color: var(--fog, #9da6b5);
          background: var(--ink, #0f1116);
          padding: 0.28rem 0.72rem;
          font-size: 0.78rem;
          font-weight: 500;
        }
        .article-tools {
          margin: 0 0 1.75rem;
          padding: 1.15rem 1.25rem;
          border: 1px solid var(--hairline-strong, rgba(255, 255, 255, 0.14));
          border-radius: 14px;
          background: var(--ink, #0f1116);
        }
        .article-tools h2 {
          margin: 0 0 0.35rem;
          color: var(--bone, #f4f6f9);
          font-size: 0.96rem;
          font-weight: 600;
        }
        .article-tools p {
          margin: 0 0 0.85rem;
          color: var(--fog, #9da6b5);
          font-size: 0.88rem;
          line-height: 1.5;
        }
        .article-tool-links {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }
        .article-tool-links a {
          color: var(--bone, #f4f6f9);
          background: var(--graphite, #151820);
          border: 1px solid var(--hairline-strong, rgba(255, 255, 255, 0.14));
          border-radius: 999px;
          padding: 0.44rem 0.85rem;
          font-size: 0.82rem;
          font-weight: 500;
          text-decoration: none;
          transition: border-color 140ms ease, color 140ms ease;
        }
        .article-tool-links a:hover,
        .article-tool-links a:focus-visible {
          border-color: var(--signal, #ffd60a);
          color: var(--signal, #ffd60a);
        }
        .article-toc {
          margin: 0 0 1.75rem;
          padding: 0.95rem 1.2rem;
          border: 1px solid var(--hairline-strong, rgba(255, 255, 255, 0.14));
          border-radius: 14px;
          background: var(--ink, #0f1116);
        }
        .article-toc summary {
          cursor: pointer;
          color: var(--bone, #f4f6f9);
          font-family: var(--font-mono), ui-monospace, monospace;
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .article-toc ul {
          margin: 0.8rem 0 0;
          padding: 0;
          list-style: none;
          display: grid;
          gap: 0.38rem;
        }
        .article-toc-link {
          color: var(--fog, #9da6b5);
          text-decoration: none;
          transition: color 140ms ease;
        }
        .article-toc-link:hover,
        .article-toc-link:focus-visible {
          color: var(--signal, #ffd60a);
        }
        .article-inline-cta {
          margin: 2.25rem 0;
          padding: 1.45rem 1.55rem;
          border: 1px solid var(--hairline-strong, rgba(255, 255, 255, 0.14));
          border-radius: 16px;
          background: var(--ink, #0f1116);
        }
        .article-inline-cta-eyebrow {
          margin: 0 0 0.45rem !important;
          color: var(--signal, #ffd60a) !important;
          font-family: var(--font-mono), ui-monospace, monospace;
          font-size: 0.74rem;
          font-weight: 500;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        article .article-inline-cta h2 {
          margin: 0 0 0.55rem;
          padding-left: 0;
          border-left: 0;
          color: var(--bone, #f4f6f9);
          font-size: clamp(1.25rem, 3vw, 1.6rem);
        }
        .article-inline-cta p:not(.article-inline-cta-eyebrow) {
          max-width: 39rem;
          margin: 0 0 1.1rem !important;
          color: var(--fog, #9da6b5) !important;
          line-height: 1.6;
        }
        .article-inline-cta a {
          display: inline-flex;
          align-items: center;
          min-height: 44px;
          padding: 0 1.25rem;
          border-radius: 999px;
          background: var(--signal, #ffd60a);
          color: #0b0c0e;
          font-weight: 600;
          text-decoration: none;
        }
      `}</style>

      <nav aria-label="Breadcrumb" style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', color: '#808A99', fontSize: '0.86rem', fontWeight: 650 }}>
        <Link href="/" style={{ color: '#FFD60A', textDecoration: 'none' }}>Home</Link>
        <span>/</span>
        <Link href="/blog" style={{ color: '#FFD60A', textDecoration: 'none' }}>Training Library</Link>
        <span>/</span>
        <span aria-current="page">{post.category}</span>
      </nav>

      <header style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: 'clamp(2rem, 5.4vw, 2.9rem)', fontWeight: '800', marginBottom: '0.75rem', lineHeight: '1.1', color: '#F2F4F8', letterSpacing: '-0.025em' }}>
          {post.title}
        </h1>
        <p style={{ margin: '0 0 1rem', color: '#A8B3C2', fontSize: '1.06rem', lineHeight: 1.65 }}>
          {post.excerpt}
        </p>
        <div className="article-meta">
          <span>{post.category}</span>
          {displayDate && <span>Published {displayDate}</span>}
          {displayUpdatedDate && <span>Updated {displayUpdatedDate}</span>}
          <span>{minutesToRead} min read</span>
          <span>By <Link href="/about" style={{ color: '#FFD60A', textDecoration: 'none' }}>Surpass</Link></span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem', marginTop: '1.15rem' }}>
          <a
            href={appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-global-cta={`${acquisition.campaign}_header`}
            data-app-store-placement={`${acquisition.campaign}_header`}
            data-copy-version={ARTICLE_COPY_VERSION}
            style={{ display: 'inline-flex', alignItems: 'center', minHeight: '44px', padding: '0 1.25rem', borderRadius: '999px', textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem', background: 'var(--signal, #ffd60a)', color: '#0b0c0e' }}
          >
            {acquisition.label}
          </a>
          <DesktopQrHandoff
            url={appStoreUrl}
            title="Scan on iPhone"
            caption="Open Surpass directly in the App Store"
          />
        </div>
      </header>
      <CompareWorkout source={post.slug} />

      {headings.length > 2 && (
        <details className="article-toc">
          <summary>Jump to section ({headings.length})</summary>
          <nav aria-label="Table of contents">
            <ul>
              {headings.map(heading => (
                <li key={heading.id} style={{ paddingLeft: heading.depth === 3 ? '0.9rem' : 0 }}>
                  <a
                    href={`#${heading.id}`}
                    className="article-toc-link"
                    style={{ color: heading.depth === 3 ? 'var(--muted, #6e7787)' : 'var(--bone, #f4f6f9)', fontSize: heading.depth === 3 ? '0.86rem' : '0.92rem', fontWeight: heading.depth === 3 ? 400 : 500 }}
                  >
                    {heading.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      )}

      <article style={{ lineHeight: '1.82', fontSize: '1.06rem', color: '#A8B3C2' }}>
        <div dangerouslySetInnerHTML={{ __html: content }} />
      </article>

      {articleTools.length > 0 && (
        <section className="article-tools" style={{ marginTop: '2.25rem' }}>
          <h2>Use the matching Surpass tool</h2>
          <p>Run the numbers from this topic, then use the result in your next session.</p>
          <div className="article-tool-links">
            {articleTools.map(tool => (
              <Link key={tool.slug} href={`/tools/${tool.slug}`} data-related-tool={tool.slug}>{tool.name}</Link>
            ))}
          </div>
        </section>
      )}

      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--hairline, rgba(255,255,255,0.08))' }}>
        <a href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`} target="_blank" rel="noopener noreferrer" style={{ padding: '0.45rem 0.9rem', background: 'var(--ink, #0f1116)', color: 'var(--fog, #9da6b5)', borderRadius: '999px', textDecoration: 'none', fontSize: '0.82rem', fontWeight: 500, border: '1px solid var(--hairline-strong, rgba(255,255,255,0.14))' }}>Share on X</a>
      </div>

      {allPosts.length > 0 && (
        <section style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--hairline, rgba(255,255,255,0.08))' }}>
          <h2 style={{ fontSize: '1.35rem', marginBottom: '1rem', fontWeight: 700, color: 'var(--bone, #f4f6f9)' }}>Related Articles</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {allPosts.map(related => (
              <Link key={related.slug} href={`/blog/${related.slug}`} style={{ display: 'block', padding: '1rem 1.15rem', background: 'var(--ink, #0f1116)', borderRadius: '14px', textDecoration: 'none', color: 'inherit', border: '1px solid var(--hairline-strong, rgba(255,255,255,0.14))' }}>
                <h3 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 600, color: 'var(--bone, #f4f6f9)' }}>{related.title}</h3>
                {related.excerpt && <p style={{ margin: '0.35rem 0 0', color: 'var(--fog, #9da6b5)', fontSize: '0.88rem', lineHeight: 1.55 }}>{related.excerpt}</p>}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section style={{ marginTop: '3rem', padding: '1.85rem', background: 'var(--ink, #0f1116)', border: '1px solid var(--hairline-strong, rgba(255,255,255,0.14))', borderRadius: '18px', color: 'var(--bone, #f4f6f9)', textAlign: 'center' }}>
        <h2 style={{ marginTop: 0, fontSize: '1.35rem', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--bone, #f4f6f9)' }}>{acquisition.headline}</h2>
        <p style={{ marginBottom: '1.35rem', fontSize: '0.98rem', color: 'var(--fog, #9da6b5)' }}>{acquisition.copy}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
          <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" data-global-cta={`${acquisition.campaign}_final`} data-app-store-placement={`${acquisition.campaign}_final`} data-copy-version={ARTICLE_COPY_VERSION} style={{ display: 'inline-flex', alignItems: 'center', minHeight: '46px', padding: '0 1.45rem', background: 'var(--signal, #ffd60a)', color: '#0b0c0e', borderRadius: '999px', textDecoration: 'none', fontWeight: 600 }}>
            Start free on iPhone
          </a>
          <DesktopQrHandoff
            url={appStoreUrl}
            title="Scan on iPhone"
            caption="Open Surpass directly in the App Store"
          />
        </div>
      </section>
    </div>
  )
}
