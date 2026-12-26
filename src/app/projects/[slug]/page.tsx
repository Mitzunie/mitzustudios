import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Cover } from '@/components/mundos/Cover'
import { ProjectButtons, TechList } from '@/components/mundos/ProjectParts'
import { Shell } from '@/components/mundos/Shell'
import { Tx } from '@/components/mundos/Tx'
import { MarkdownRenderer } from '@/components/shared/MarkdownRenderer'
import { prisma } from '@/lib/db'
import { parseTitle, splitTechnologies, worldStyle } from '@/lib/project-view'

export const dynamic = 'force-dynamic'

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = await prisma.project.findUnique({
    where: { slug, status: 'PUBLISHED' },
  })

  if (!project) return {}

  return {
    title: parseTitle(project.title).name,
    description: project.description,
  }
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const [project, published] = await Promise.all([
    prisma.project.findUnique({
      where: { slug, status: 'PUBLISHED' },
      include: { technologies: true },
    }),
    // El lugar en la lista define el color y cuál es el siguiente
    prisma.project.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { createdAt: 'desc' },
      select: { slug: true, title: true },
    }),
  ])

  if (!project) {
    notFound()
  }

  const index = Math.max(
    0,
    published.findIndex((p) => p.slug === slug),
  )
  const next = published[(index + 1) % published.length]
  const { label, name } = parseTitle(project.title)
  const { techs, site } = splitTechnologies(project.technologies)

  return (
    <Shell>
      <article>
        <header className={`fh ${project.imageUrl ? '' : 'no-pic'}`} style={worldStyle(index)}>
          <div className="tm-wrap h">
            <Link href="/projects" className="back">
              <Tx k="projects.backToProjects" />
            </Link>
            {label && <span className="w-label">{label}</span>}
            <h1>{name}</h1>
            <div className="fd">
              <p>{project.description}</p>
              <div>
                <TechList techs={techs} />
                <ProjectButtons site={site} />
              </div>
            </div>
          </div>
        </header>
        {project.imageUrl && (
          <div className="fm">
            <div>
              <Cover
                src={project.imageUrl}
                alt={name}
                name={name}
                sizes="(max-width: 1180px) 95vw, 1140px"
                priority
              />
            </div>
          </div>
        )}
        <div className="ar">
          {project.content && <MarkdownRenderer content={project.content} />}
        </div>
      </article>
      {next && next.slug !== slug && (
        <div className="next-sec">
          <Link href={`/projects/${next.slug}`} className="tm-wrap next pj rv">
            <span>
              <Tx k="mundos.projects.next" />
            </span>
            <strong>{parseTitle(next.title).name}</strong>
          </Link>
        </div>
      )}
    </Shell>
  )
}
