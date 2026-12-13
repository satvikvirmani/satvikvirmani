import path from 'path'
import { getMDXData } from '@/app/projects/utils'

export type Poem = {
  slug: string
  title: string
  year: string
  placeholder: boolean
  content: string
  first: string
}

/** Poems live in app/poems/posts/*.mdx. Frontmatter: title, publishedAt (year is enough), placeholder. */
export function getPoems(): Poem[] {
  return getMDXData(path.join(process.cwd(), 'app', 'poems', 'posts'))
    .map(({ slug, metadata, content }) => {
      const m = metadata as unknown as Record<string, string>
      return {
        slug,
        title: m.title,
        year: m.publishedAt ?? '',
        placeholder: m.placeholder === 'true',
        content,
        first: content.split('\n').find((l) => l.trim() && !l.startsWith('{/*'))?.trim() ?? '',
      }
    })
    .sort((a, b) => Number(a.placeholder) - Number(b.placeholder) || b.year.localeCompare(a.year))
}
