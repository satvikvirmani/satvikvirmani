import { notFound } from 'next/navigation'
import { CustomMDX } from '@/app/components/mdx'
import Image from 'next/image'
import Link from 'next/link'
import { formatDate, getProjectPosts, readingTime } from '@/app/projects/utils'
import { baseUrl } from '@/app/sitemap'
import { PROJECT_META } from '@/app/data/site'
import ReadingBar from '@/app/components/ui/ReadingBar'

export async function generateStaticParams() {
  const posts = getProjectPosts()

  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: { params: any }) {
  const { slug } = await params;

  const post = getProjectPosts().find((post) => post.slug === slug)
  if (!post) {
    return
  }

  const {
    title,
    subtitle,
    publishedAt: publishedTime,
    summary: description,
    image,
  } = post.metadata
  const ogImage = image
    ? image
    : `${baseUrl}/og?title=${encodeURIComponent(title)}`

  return {
    title,
    description,
    openGraph: {
      title,
      subtitle,
      description,
      type: 'article',
      publishedTime,
      url: `${baseUrl}/projects/${post.slug}`,
      images: [
        {
          url: ogImage,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  }
}

export default async function Project({ params }: { params: any }) {
  const { slug } = await params;

  const post = getProjectPosts().find((post) => post.slug === slug)

  if (!post) {
    notFound()
  }

  const meta = PROJECT_META[slug]
  const color = meta?.color ?? '#0A0A0A'
  const fg = meta?.fg ?? '#F2EDE4'
  const ordered = getProjectPosts().sort(
    (a, b) => (PROJECT_META[a.slug]?.order ?? 99) - (PROJECT_META[b.slug]?.order ?? 99) || b.metadata.publishedAt.localeCompare(a.metadata.publishedAt),
  )
  const next = ordered[(ordered.findIndex((p) => p.slug === slug) + 1) % ordered.length]
  const nextMeta = PROJECT_META[next.slug]

  return (
    <article data-chapter="page" className="story">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: `${baseUrl}${post.metadata.image}`,
            url: `${baseUrl}/projects/${post.slug}`,
            author: { '@type': 'Person', name: 'Satvik Virmani', url: baseUrl },
          }),
        }}
      />
      <ReadingBar color={color} />
      <header className="story__hero" style={{ background: color, color: fg }}>
        <Link href="/projects" className="mono back">← All projects</Link>
        <div className="story__meta mono">
          <span className="pill">{meta?.tag ?? 'Archive'}</span>
          <span>{formatDate(post.metadata.publishedAt)}</span>
          <span>{readingTime(post.content)} min read</span>
        </div>
        <h1 className="display story__title">{post.metadata.title}</h1>
        <p className="story__sub">{post.metadata.subtitle}</p>
      </header>
      <figure className="frame story__cover">
        <Image src={post.metadata.image} alt={`${post.metadata.title} cover`} width={1600} height={1000} priority />
      </figure>
      <div className="prose">
        <CustomMDX source={post.content} />
      </div>
      <Link href={`/projects/${next.slug}`} className="next-card" style={{ background: nextMeta?.color ?? '#0A0A0A', color: nextMeta?.fg ?? '#F2EDE4' }} data-cursor="NEXT">
        <span className="mono">Next project</span>
        <span className="display">{next.metadata.title} →</span>
      </Link>
    </article>
  )
}
