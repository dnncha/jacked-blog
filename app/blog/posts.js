import generatedPosts from './posts.generated.json'

export const allBlogPosts = generatedPosts

export const legacyBlogSlugs = {
  'creatine-loading-phase-necessary': 'creatine-loading-phase-necessary-research',
  'muscle-memory-hypertrophy-detraining-science': 'muscle-memory-myonuclei-retention-science',
  'muscle-memory-detraining-science-2026': 'muscle-memory-myonuclei-retention-science',
  'muscle-memory-science-gains-faster': 'muscle-memory-myonuclei-retention-science',
  'muscle-memory-science-gains': 'muscle-memory-myonuclei-retention-science',
  'mind-muscle-connection-science-gains': 'mind-muscle-connection-science',
  'psychology-muscle-building-habits': 'psychology-muscle-building-mindset-habits',
  'creatine-science-2025': 'creatine-monohydrate-science-2026',
}

export function canonicalBlogSlug(slug) {
  return legacyBlogSlugs[slug] || slug
}

// Canonical posts are the only articles that belong in discovery surfaces.
// Legacy and merged URLs remain routable for redirects and old bookmarks, but
// must not compete with their destination in the sitemap, feed, search, or
// related-article UI.
export const canonicalBlogPosts = allBlogPosts.filter(post => canonicalBlogSlug(post.slug) === post.slug)

export function findBlogPost(slug) {
  const canonicalSlug = canonicalBlogSlug(slug)
  return allBlogPosts.find(post => post.slug === canonicalSlug) || null
}
