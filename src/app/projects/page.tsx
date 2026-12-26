import type { Metadata } from 'next'
import Link from 'next/link'
import { Cover } from '@/components/mundos/Cover'
import { ProjectButtons, TechList } from '@/components/mundos/ProjectParts'
import { Shell } from '@/components/mundos/Shell'
import { Tx } from '@/components/mundos/Tx'
import { prisma, withDatabaseFallback } from '@/lib/db'
import { parseTitle, splitTechnologies, worldStyle } from '@/lib/project-view'

export const dynamic = 'force-dynamic'

const PROJECTS_PER_PAGE = 9

export const metadata: Metadata = {
  title: 'Todos los Proyectos',
  description: 'Explora todos los proyectos en los que he trabajado',
}

interface ProjectsPageProps {
  searchParams: Promise<{ page?: string }>
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const params = await searchParams
  const currentPage = Math.max(1, Math.floor(Number(params.page)) || 1)
  const offset = (currentPage - 1) * PROJECTS_PER_PAGE

  const [projects, totalProjects] = await Promise.all([
    withDatabaseFallback(
      () =>
        prisma.project.findMany({
          where: { status: 'PUBLISHED' },
          orderBy: { createdAt: 'desc' },
          skip: offset,
          take: PROJECTS_PER_PAGE,
          include: { technologies: true },
        }),
      [],
      'cargar proyectos publicados',
    ),
    withDatabaseFallback(
      () => prisma.project.count({ where: { status: 'PUBLISHED' } }),
      0,
      'contar proyectos publicados',
    ),
  ])

  const totalPages = Math.ceil(totalProjects / PROJECTS_PER_PAGE)

  return (
    <Shell>
      <section className="tm-head">
        <div className="tm-wrap h">
          <h1 className="tm-h1">
            <Tx k="projects.page.title" />
          </h1>
          <p>
            <Tx k="projects.page.description" />
          </p>
        </div>
      </section>

      {projects.length === 0 ? (
        <p className="tm-wrap empty">
          <Tx k="projects.noProjects" />
        </p>
      ) : (
        <div className="wl">
          {projects.map((project, i) => {
            const { label, name } = parseTitle(project.title)
            const { techs, site } = splitTechnologies(project.technologies)
            return (
              <article
                key={project.id}
                className="wp rv"
                style={{ ...worldStyle(offset + i), '--i': i } as React.CSSProperties}
              >
                <div className="wt">
                  {label && <span className="w-label">{label}</span>}
                  <h2>{name}</h2>
                  <p>{project.description}</p>
                  <TechList techs={techs} />
                  <ProjectButtons slug={project.slug} site={site} />
                </div>
                <div className="wv">
                  <Cover
                    src={project.imageUrl}
                    alt=""
                    name={name}
                    sizes="(max-width: 860px) 95vw, 55vw"
                    priority={i === 0}
                  />
                </div>
              </article>
            )
          })}
        </div>
      )}

      {totalPages > 1 && (
        <nav className="pager" aria-label="Paginación de proyectos">
          {currentPage > 1 && (
            <Link href={`/projects?page=${currentPage - 1}`}>
              <Tx k="projects.page.previous" />
            </Link>
          )}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <Link
              key={page}
              href={`/projects?page=${page}`}
              aria-current={page === currentPage ? 'page' : undefined}
            >
              {page}
            </Link>
          ))}
          {currentPage < totalPages && (
            <Link href={`/projects?page=${currentPage + 1}`}>
              <Tx k="projects.page.next" />
            </Link>
          )}
        </nav>
      )}
    </Shell>
  )
}
