import { sanityClient } from './client'

// ============================================================
// PAGE QUERIES — fetch editable page content
// ============================================================

export async function getPageContent(slug: string) {
  return sanityClient.fetch(
    `*[_type == "page" && slug.current == $slug][0]{
      title,
      description,
      "slug": slug.current,
      heroHeadline,
      heroSubhead,
      heroImage {
        asset-> { url, metadata { dimensions } }
      },
      content[] {
        ...,
        _type == "image" => {
          asset-> { url, metadata { dimensions } }
        }
      }
    }`,
    { slug }
  )
}

// ============================================================
// BLOG QUERIES
// ============================================================

export async function getAllBlogPosts() {
  return sanityClient.fetch(
    `*[_type == "blogPost"] | order(publishedAt desc) {
      _id,
      title,
      "slug": slug.current,
      excerpt,
      publishedAt,
      featuredImage {
        asset-> { url, metadata { dimensions } }
      },
      author-> { name, image { asset-> { url } } },
      categories[]-> { title, "slug": slug.current }
    }`
  )
}

export async function getBlogPost(slug: string) {
  return sanityClient.fetch(
    `*[_type == "blogPost" && slug.current == $slug][0]{
      _id,
      title,
      "slug": slug.current,
      excerpt,
      publishedAt,
      featuredImage {
        asset-> { url, metadata { dimensions } }
      },
      author-> { name, bio, image { asset-> { url } } },
      categories[]-> { title, "slug": slug.current },
      body[] {
        ...,
        _type == "image" => {
          asset-> { url, metadata { dimensions } },
          alt,
          caption
        }
      },
      "seo": {
        metaTitle,
        metaDescription
      }
    }`,
    { slug }
  )
}

// ============================================================
// SITE SETTINGS QUERIES
// ============================================================

export async function getSiteSettings() {
  return sanityClient.fetch(
    `*[_type == "siteSettings"][0]{
      siteName,
      tagline,
      logo {
        asset-> { url }
      },
      contactEmail,
      contactPhone,
      address,
      socialLinks[] {
        platform,
        url
      },
      footerText,
      "colors": {
        primaryColor,
        accentColor
      }
    }`
  )
}

// ============================================================
// NAVIGATION QUERIES
// ============================================================

export async function getNavigation() {
  return sanityClient.fetch(
    `*[_type == "navigation"][0]{
      mainNav[] {
        label,
        href,
        children[] {
          label,
          href
        }
      },
      footerNav[] {
        label,
        href
      }
    }`
  )
}
