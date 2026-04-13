'use client'

/**
 * Sanity Studio embedded in the Next.js app.
 * Client accesses their dashboard at: yoursite.com/studio
 *
 * This page renders the full Sanity Studio interface where
 * clients can edit pages, blog posts, site settings, and navigation.
 */

import { NextStudio } from 'next-sanity/studio'
import config from '../../../../sanity.config'

export default function StudioPage() {
  return <NextStudio config={config} />
}
