import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Shell } from '@/components/mundos/Shell'
import { prisma, withDatabaseFallback } from '@/lib/db'
import { darkWorldStyle, formatDate } from '@/lib/project-view'
import { en, es, LOCALES } from '@/shared'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Artículos sobre desarrollo web, tecnología y proyectos',
}

interface BlogPageProps {
  searchParams: Promise<{ locale?: string }>
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams
  const locale = params.locale === 'en' ? 'en' : 'es'
  const dict = locale === 'en' ? en : es

  const posts = await withDatabaseFallback(
    () =>
      prisma.post.findMany({
        where: { published: true, locale },
        orderBy: { createdAt: 'desc' },
      }),
    [],
    'cargar publicaciones del blog',
  )

  return (
    <Shell>
      <section className="tm-head" lang={locale}>
        <div className="tm-wrap h">
          <h1 className="tm-h1">{dict.blog.title}</h1>
          <p>{dict.blog.subtitle}</p>
        </div>
      </section>
      <section className="bl" lang={locale} aria-label={dict.blog.title}>
        <div className="tm-wrap">
          <nav className="bl-lang" aria-label={dict.mundos.blog.language}>
            {LOCALES.map((loc) => (
              <Link
                key={loc}
                href={loc === 'es' ? '/blog' : `/blog?locale=${loc}`}
                aria-current={locale === loc ? 'page' : undefined}
                lang={loc}
              >
                {loc === 'es' ? 'Español' : 'English'}
              </Link>
            ))}
          </nav>
          {posts.length === 0 ? (
            <p className="lg-sub py-10">{dict.blog.noPosts}</p>
          ) : (
            <div className="pg">
              {posts.map((post, i) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="po pj rv"
                  style={darkWorldStyle(i)}
                >
                  {post.imageUrl ? (
                    <>
                      <Image
                        src={post.imageUrl}
                        alt=""
                        fill
                        sizes="(max-width: 860px) 95vw, 60vw"
                        className="object-cover"
                      />
                      <span className="ph-shade" aria-hidden="true" />
                    </>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src="/mundos/m.webp" alt="" className="po-ghost" />
                  )}
                  <span>
                    <time dateTime={post.createdAt.toISOString()}>
                      {formatDate(post.createdAt, locale)}
                    </time>
                    <strong>{post.title}</strong>
                    {post.excerpt && <em>{post.excerpt}</em>}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </Shell>
  )
}
