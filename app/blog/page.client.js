'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { buildAppStoreUrl } from '../campaign.mjs'
import DesktopQrHandoff from '../components/DesktopQrHandoff'

const PAGE_SIZE = 24
const APP_STORE_URL = buildAppStoreUrl('blog_hub')
const BLOG_HUB_COPY_VERSION = 'blog_hub_promise_v2'

const quickHubLinks = [
  ['/most-attractive-male-muscles', 'Attractive muscles meta-analysis'],
  ['/doggcrapp-training', 'Doggcrapp (DC) guide'],
  ['/exercises', 'Exercise library'],
  ['/muscles', 'Muscle groups'],
  ['/programs', 'Free programs'],
  ['/tools', 'Lifting calculators'],
  ['/surpass-vs-hevy', 'Surpass vs Hevy'],
  ['/import-workout-history', 'Import 5-app CSV'],
]

const FEATURED_SLUGS = [
  'alternatives-to-rp-hypertrophy-app',
  'best-hypertrophy-app-ios-review',
  'rpe-vs-rir-autoregulation-2025',
]

const VALID_SORTS = new Set(['newest', 'oldest', 'title'])

function formatDate(value) {
  if (!value || Number.isNaN(new Date(value).getTime())) return ''
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(value))
}

export default function BlogIndexClient({ allPosts, categories }) {
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const hydratedRef = useRef(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const initialQuery = params.get('search') || ''
    const initialCategory = params.get('category') || ''
    const initialSort = params.get('sort') || 'newest'
    if (initialQuery) setQuery(initialQuery)
    if (initialCategory && categories.includes(initialCategory)) setSelectedCategory(initialCategory)
    if (VALID_SORTS.has(initialSort)) setSortBy(initialSort)
    hydratedRef.current = true
  }, [categories])

  useEffect(() => {
    if (!hydratedRef.current) return
    const timer = window.setTimeout(() => {
      const url = new URL(window.location.href)
      const trimmed = query.trim()
      if (trimmed) url.searchParams.set('search', trimmed)
      else url.searchParams.delete('search')
      if (selectedCategory) url.searchParams.set('category', selectedCategory)
      else url.searchParams.delete('category')
      if (sortBy !== 'newest') url.searchParams.set('sort', sortBy)
      else url.searchParams.delete('sort')
      const next = `${url.pathname}${url.search}${url.hash}`
      const current = `${window.location.pathname}${window.location.search}${window.location.hash}`
      if (next !== current) window.history.replaceState(null, '', next)
    }, 350)
    return () => window.clearTimeout(timer)
  }, [query, selectedCategory, sortBy])

  const showFeatured = !query && !selectedCategory
  const featuredPosts = useMemo(() => {
    if (!showFeatured) return []
    return FEATURED_SLUGS
      .map((slug) => allPosts.find((post) => post.slug === slug))
      .filter(Boolean)
      .slice(0, 3)
  }, [allPosts, showFeatured])

  const featuredSlugSet = useMemo(() => new Set(featuredPosts.map((post) => post.slug)), [featuredPosts])

  const filtered = useMemo(() => {
    let results = showFeatured ? allPosts.filter((post) => !featuredSlugSet.has(post.slug)) : allPosts
    if (selectedCategory) results = results.filter((post) => post.category === selectedCategory)
    if (query) {
      const q = query.toLowerCase().trim()
      results = results.filter((post) =>
        post.title.toLowerCase().includes(q) || post.excerpt.toLowerCase().includes(q)
      )
    }

    const sorted = [...results]
    if (sortBy === 'oldest') sorted.sort((a, b) => new Date(a.date) - new Date(b.date))
    else if (sortBy === 'title') sorted.sort((a, b) => a.title.localeCompare(b.title))
    else sorted.sort((a, b) => new Date(b.date) - new Date(a.date))
    return sorted
  }, [allPosts, featuredSlugSet, query, selectedCategory, showFeatured, sortBy])

  const visiblePosts = filtered.slice(0, visibleCount)
  const remainingArchive = filtered.slice(visibleCount)
  const canLoadMore = visibleCount < filtered.length

  return (
    <div className="blog-page">
      <style>{`
        .blog-page {
          min-height: 100vh;
          background: #050507;
          color: #F2F4F8;
        }

        .blog-wrap {
          width: min(1160px, calc(100% - 32px));
          margin: 0 auto;
        }

        .blog-hero {
          padding: 58px 0 44px;
          border-bottom: 1px solid #2A2E38;
          background: #050507;
        }

        .blog-hero h1 {
          max-width: 820px;
          margin: 0;
          color: #F2F4F8;
          font-size: clamp(2.5rem, 6vw, 4.6rem);
          line-height: 0.98;
          font-weight: 850;
          letter-spacing: -0.025em;
        }

        .blog-hero p {
          max-width: 68ch;
          margin: 18px 0 0;
          color: #A8B3C2;
          font-size: 1.08rem;
          line-height: 1.65;
        }

        .blog-metrics {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 24px;
        }

        .blog-metrics span {
          border: 1px solid #2A2E38;
          border-radius: 10px;
          padding: 8px 13px;
          color: #FFD60A;
          background: #12141A;
          font-size: 0.88rem;
          font-weight: 700;
        }

        .blog-hero-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 24px;
        }

        .blog-hero-actions a {
          min-height: 46px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          padding: 0 18px;
          text-decoration: none;
          font-weight: 800;
        }

        .blog-hero-actions a:first-child {
          background: #FFD60A;
          color: #050507;
        }

        .blog-hero-actions a:last-child {
          border: 1px solid #2A2E38;
          background: #12141A;
          color: #F2F4F8;
        }

        .blog-library {
          padding: 44px 0 84px;
          background: #0A0C10;
          color: #F2F4F8;
        }

        .library-top {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 22px;
        }

        .library-top h2 {
          margin: 0;
          color: #F2F4F8;
          font-size: clamp(1.75rem, 3.6vw, 2.5rem);
          line-height: 1.08;
          letter-spacing: -0.02em;
        }

        .library-top p {
          max-width: 70ch;
          margin: 10px 0 0;
          color: #A8B3C2;
          font-size: 1rem;
          line-height: 1.6;
        }

        .library-top > span {
          color: #808A99;
          font-weight: 700;
          white-space: nowrap;
        }

        .library-controls {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 14px;
        }

        .library-controls input,
        .library-controls select {
          min-height: 46px;
          border-radius: 10px;
          border: 1px solid #2A2E38;
          background: #12141A;
          color: #F2F4F8;
          font-size: 0.96rem;
          font-weight: 600;
        }

        .library-controls input {
          flex: 1 1 300px;
          padding: 0 14px;
        }

        .library-controls select {
          padding: 0 14px;
        }

        .category-row,
        .seo-links {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 10px;
          margin-bottom: 14px;
        }

        .category-row button {
          min-height: 40px;
          padding: 0 15px;
          border-radius: 999px;
          border: 1px solid #2A2E38;
          background: #12141A;
          color: #A8B3C2;
          cursor: pointer;
          font-weight: 700;
          white-space: nowrap;
        }

        .category-row button.selected {
          border-color: #FFD60A;
          background: #FFD60A;
          color: #050507;
        }

        .seo-links {
          flex-wrap: wrap;
          overflow: visible;
          margin-bottom: 24px;
        }

        .seo-links a {
          padding: 7px 13px;
          border-radius: 999px;
          border: 1px solid var(--hairline-strong, rgba(255, 255, 255, 0.14));
          background: var(--ink, #0f1116);
          color: var(--fog, #9da6b5);
          font-size: 0.84rem;
          font-weight: 500;
          text-decoration: none;
          transition: border-color 140ms ease, color 140ms ease;
        }

        .seo-links a:hover,
        .seo-links a:focus-visible {
          border-color: rgba(255, 255, 255, 0.28);
          color: var(--bone, #f4f6f9);
        }

        .featured-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
          margin: 0 0 24px;
        }

        .featured-card {
          display: block;
          min-height: 165px;
          padding: 20px;
          border-radius: 14px;
          border: 1px solid #2A2E38;
          background: #1A1D24;
          color: #F2F4F8;
          text-decoration: none;
          transition: border-color 140ms ease;
        }

        .featured-card:hover {
          border-color: #FFD60A;
        }

        .featured-card span {
          color: #FFD60A;
          font-size: 0.8rem;
          font-weight: 750;
        }

        .featured-card h3 {
          margin: 10px 0 10px;
          font-size: 1.08rem;
          line-height: 1.3;
          color: #F2F4F8;
        }

        .featured-card p {
          margin: 0;
          color: #A8B3C2;
          font-size: 0.9rem;
          line-height: 1.55;
        }

        .article-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 14px;
        }

        .article-card {
          color: inherit;
          text-decoration: none;
        }

        .article-card article {
          display: flex;
          flex-direction: column;
          min-height: 185px;
          height: 100%;
          border-radius: 14px;
          padding: 18px;
          border: 1px solid #2A2E38;
          background: #12141A;
          transition: border-color 140ms ease;
        }

        .article-card:hover article {
          border-color: #FFD60A;
        }

        .article-card span {
          color: #FFD60A;
          font-weight: 700;
          font-size: 0.8rem;
          margin-bottom: 10px;
        }

        .article-card h3 {
          margin: 0 0 12px;
          color: #F2F4F8;
          font-size: 1.04rem;
          line-height: 1.34;
        }

        .article-card p {
          margin: 0;
          color: #A8B3C2;
          font-size: 0.9rem;
          line-height: 1.55;
        }

        .article-card time {
          margin-top: auto;
          padding-top: 14px;
          color: #808A99;
          font-size: 0.8rem;
          font-weight: 650;
        }

        .blog-cta {
          margin: 32px 0;
          padding: 26px;
          border-radius: 16px;
          border: 1px solid #2A2E38;
          background: #12141A;
          color: #F2F4F8;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
        }

        .blog-cta h2 {
          margin: 0 0 8px;
          font-size: 1.4rem;
          line-height: 1.15;
        }

        .blog-cta p {
          margin: 0;
          color: #A8B3C2;
          line-height: 1.55;
        }

        .blog-cta a {
          flex: 0 0 auto;
          min-height: 46px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          padding: 0 18px;
          background: #FFD60A;
          color: #050507;
          text-decoration: none;
          font-weight: 800;
        }

        .load-more-row {
          margin-top: 28px;
          text-align: center;
        }

        .load-more-row button {
          min-height: 46px;
          padding: 0 23px;
          border-radius: 10px;
          border: 1px solid #2A2E38;
          background: #1A1D24;
          color: #F2F4F8;
          cursor: pointer;
          font-weight: 750;
        }

        .library-map {
          margin-top: 34px;
          border-top: 1px solid #2A2E38;
          border-bottom: 1px solid #2A2E38;
        }

        .library-map summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          min-height: 58px;
          color: #F2F4F8;
          cursor: pointer;
          font-weight: 750;
          list-style: none;
        }

        .library-map summary::-webkit-details-marker {
          display: none;
        }

        .library-map summary::after {
          content: '+';
          color: #A8B3C2;
          font-size: 1.4rem;
          line-height: 1;
        }

        .library-map[open] summary::after {
          content: '−';
        }

        .library-map summary span:last-child {
          color: #808A99;
          font-size: 0.84rem;
          font-weight: 650;
        }

        .library-map nav {
          padding: 4px 0 24px;
        }

        .library-map-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 8px 18px;
        }

        .library-map-grid a {
          display: block;
          padding: 8px 0;
          color: #A8B3C2;
          font-size: 0.9rem;
          line-height: 1.35;
          text-decoration: underline;
          text-decoration-color: #2A2E38;
          text-underline-offset: 3px;
        }

        .library-map-grid a:hover {
          color: #FFD60A;
          text-decoration-color: #FFD60A;
        }

        .library-map-grid small {
          display: block;
          margin-bottom: 2px;
          color: #808A99;
          font-size: 0.74rem;
          font-weight: 700;
        }

        .empty-state {
          padding: 38px;
          text-align: center;
          color: #A8B3C2;
          font-weight: 700;
        }

        @media (max-width: 760px) {
          .blog-hero {
            padding: 44px 0 36px;
          }

          .library-top {
            align-items: flex-start;
            flex-direction: column;
          }

          .featured-row {
            grid-template-columns: 1fr;
          }

          .blog-cta {
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}</style>

      <section className="blog-hero">
        <div className="blog-wrap">
          <h1>Training library for smarter hypertrophy.</h1>
          <p>
            Practical guides on progressive overload, RIR, deloads, exercise selection, recovery, evidence-backed fundamentals, workout imports, and programming decisions.
          </p>
          <div className="blog-metrics">
            <span>{allPosts.length} guides</span>
            <span>{categories.length} topics</span>
            <span>Built for Surpass lifters</span>
          </div>
          <div className="blog-hero-actions" style={{ alignItems: 'center' }}>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-global-cta="blog_hub_hero"
              data-app-store-placement="blog_hub_hero"
              data-app-store-campaign="blog_hub"
              data-experiment="blog_hub_cta"
              data-experiment-variant="outcome_v1"
              data-copy-version={BLOG_HUB_COPY_VERSION}
            >
              Start free on iPhone
            </a>
            <Link href="#library">Browse articles</Link>
            <DesktopQrHandoff
              url={APP_STORE_URL}
              title="Scan on iPhone"
              caption="Open Surpass directly in the App Store"
            />
          </div>
        </div>
      </section>

      <section className="blog-library" id="library">
        <div className="blog-wrap">
          <div className="library-top">
            <div>
              <h2>Find the reason behind the next set.</h2>
              <p>
                Search the Surpass library when you want the training logic behind the app: how to progress, when to hold back, what to track, and how to move your history.
              </p>
            </div>
            <span>{allPosts.length} canonical guides</span>
          </div>

          <div className="library-controls">
            <input
              type="text"
              aria-label="Search training articles"
              placeholder="Search hypertrophy, RIR, creatine, deload..."
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setVisibleCount(PAGE_SIZE)
              }}
            />
            <select
              aria-label="Sort training articles"
              value={sortBy}
              onChange={(event) => {
                setSortBy(event.target.value)
                setVisibleCount(PAGE_SIZE)
              }}
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="title">A-Z</option>
            </select>
          </div>

          <div className="category-row" aria-label="Filter training articles by category">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('')
                setVisibleCount(PAGE_SIZE)
              }}
              className={selectedCategory === '' ? 'selected' : ''}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                onClick={() => {
                  setSelectedCategory(category)
                  setVisibleCount(PAGE_SIZE)
                }}
                className={selectedCategory === category ? 'selected' : ''}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="seo-links">
            {quickHubLinks.map(([href, label]) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
          </div>

          {featuredPosts.length > 0 && (
            <div className="featured-row" aria-label="Start here">
              {featuredPosts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="featured-card">
                  <span>Start here</span>
                  <h3>{post.title}</h3>
                  {post.excerpt && <p>{post.excerpt}</p>}
                </Link>
              ))}
            </div>
          )}

          <div className="article-grid">
            {visiblePosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="article-card">
                <article>
                  <span>{post.category}</span>
                  <h3>{post.title}</h3>
                  {post.excerpt && <p>{post.excerpt}</p>}
                  {formatDate(post.date) && <time dateTime={post.date}>{formatDate(post.date)}</time>}
                </article>
              </Link>
            ))}
          </div>

          {visiblePosts.length > 11 && (
            <section className="blog-cta">
              <div>
                <h2>Use the research while you train.</h2>
                <p>Surpass turns RIR, volume, rest timing, imports, and progress history into a faster iPhone workout log.</p>
              </div>
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-global-cta="blog_hub_mid"
                data-app-store-placement="blog_hub_mid"
                data-app-store-campaign="blog_hub"
                data-experiment="blog_hub_cta"
                data-experiment-variant="outcome_v1"
                data-copy-version={BLOG_HUB_COPY_VERSION}
              >
                Start free on iPhone
              </a>
            </section>
          )}

          {canLoadMore && (
            <div className="load-more-row">
              <button type="button" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
                Load more articles
              </button>
            </div>
          )}

          {remainingArchive.length > 0 && (
            <details className="library-map">
              <summary>
                <span>Browse more articles in the archive</span>
                <span>{remainingArchive.length} more guides</span>
              </summary>
              <nav aria-label="Additional training library archive">
                <div className="library-map-grid">
                  {remainingArchive.map((post) => (
                    <Link key={`library-map-${post.slug}`} href={`/blog/${post.slug}`}>
                      <small>{post.category}</small>
                      {post.title}
                    </Link>
                  ))}
                </div>
              </nav>
            </details>
          )}

          {filtered.length === 0 && featuredPosts.length === 0 && <p className="empty-state">No articles found.</p>}
        </div>
      </section>
    </div>
  )
}
