import page from './page'
import blogPost from './blogPost'
import author from './author'
import category from './category'
import siteSettings from './siteSettings'
import navigation from './navigation'

export const schemaTypes = [
  // Content
  page,
  blogPost,

  // Supporting
  author,
  category,

  // Singletons (one instance each)
  siteSettings,
  navigation,
]
