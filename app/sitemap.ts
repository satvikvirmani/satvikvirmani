import { getProjectPosts } from '@/app/projects/utils'
import { getPoems } from '@/app/poems/utils'

export const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://satvikvirmani.vercel.app'

export default async function sitemap() {
  const today = new Date().toISOString().split('T')[0]
  const routes = ['', '/projects', '/poems', '/resume'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: today,
  }))
  const projects = getProjectPosts().map((post) => ({
    url: `${baseUrl}/projects/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }))
  const poems = getPoems()
    .filter((p) => !p.placeholder)
    .map((p) => ({ url: `${baseUrl}/poems/${p.slug}`, lastModified: today }))
  return [...routes, ...projects, ...poems]
}
