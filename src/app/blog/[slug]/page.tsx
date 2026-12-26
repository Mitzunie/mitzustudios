import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Shell } from '@/components/mundos/Shell'
import { MarkdownRenderer } from '@/components/shared/MarkdownRenderer'
import { prisma } from '@/lib/db'
import { darkWorldStyle, formatDate } from '@/lib/project-view'
import { en, es } from '@/shared'

export const dynamic = 'force-dynamic'

interface PostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await prisma.post.findUnique({
    where: { slug, published: true },
  })

  if (!post) return {}

  return {
    title: post.title,
    description: post.excerpt || post.title,
  }
}

export default async function PostDetailPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = await prisma.post.findUnique({
    where: { slug, published: true },
    include: {
      author: { select: { name: true } },
    },
  })

  if (!post) {
    notFound()
  }

  const others = await prisma.post.findMany({
    where: { published: true, locale: post.locale },
    orderBy: { createdAt: 'desc' },
    select: { slug: true, title: true },
  })
  const index = Math.max(
    0,
    others.findIndex((p) => p.slug === slug),
  )
  const next = others[(index + 1) % others.length]
  const dict = post.locale === 'en' ? en : es

  return (
    <Shell>
      <article lang={post.locale}>
        <header className={`ph ${post.imageUrl ? '' : 'no-pic'}`} style={darkWorldStyle(index)}>
          {post.imageUrl && (
            <>
              <Image
                src={post.imageUrl}
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
              <span className="ph-shade" aria-hidden="true" />
            </>
          )}
          <div className="ph-in h">
            <Link href={post.locale === 'en' ? '/blog?locale=en' : '/blog'} className="back">
              {dict.blog.backToBlog}
            </Link>
            <h1>{post.title}</h1>
            <p>
              {post.author.name && (
                <>
                  {dict.blog.by.charAt(0).toUpperCase() + dict.blog.by.slice(1)} {post.author.name}
                  {', '}
                </>
              )}
              <time dateTime={post.createdAt.toISOString()}>
                {formatDate(post.createdAt, post.locale)}
              </time>
            </p>
          </div>
        </header>
        <div className="ar">
          <MarkdownRenderer content={post.content} />
        </div>
      </article>
      {next && next.slug !== slug && (
        <div className="next-sec" lang={post.locale}>
          <Link href={`/blog/${next.slug}`} className="tm-wrap next pj rv">
            <span>{dict.mundos.blog.next}</span>
            <strong>{next.title}</strong>
          </Link>
        </div>
      )}
    </Shell>
  )
}
