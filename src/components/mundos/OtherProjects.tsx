import Link from 'next/link'
import { prisma, withDatabaseFallback } from '@/lib/db'
import { hasOwnDoor, parseTitle } from '@/lib/project-view'
import { SITE } from '@/shared/site'
import { Cover } from './Cover'
import { Tx } from './Tx'

const MAX_PROJECTS = 5
const SIZES = '(max-width: 800px) 95vw, 440px'

/** Proyectos publicados en el panel, menos los que ya tienen puerta, y MS Experience. */
export async function OtherProjects() {
  const projects = await withDatabaseFallback(
    () =>
      prisma.project.findMany({
        where: { status: 'PUBLISHED' },
        orderBy: { createdAt: 'desc' },
        select: { id: true, slug: true, title: true, description: true, imageUrl: true },
      }),
    [],
    'cargar proyectos de la portada',
  )

  return (
    <section id="projects" className="tm-sec" style={{ paddingBottom: 120 }}>
      <div className="tm-wrap flex flex-col gap-9">
        <h2 className="tm-h2-s rv">
          <Tx k="mundos.home.others" />
        </h2>
        <div className="tiles">
          {projects
            .filter((project) => !hasOwnDoor(project.slug))
            .slice(0, MAX_PROJECTS)
            .map((project) => {
              const { name } = parseTitle(project.title)
              return (
                <Link key={project.id} href={`/projects/${project.slug}`} className="tile pj rv">
                  <span className="tile-pic">
                    <Cover src={project.imageUrl} alt="" name={name} sizes={SIZES} />
                  </span>
                  <span className="tile-txt">
                    <strong>{name}</strong>
                    <span>{project.description}</span>
                  </span>
                </Link>
              )
            })}
          <a href={SITE.experience} className="tile pj rv">
            <span className="tile-pic" style={{ background: '#2d1b4e' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/mundos/exp.webp"
                alt=""
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="tile-txt">
              <strong>MS Experience</strong>
              <span>
                <Tx k="mundos.home.experience" />
              </span>
            </span>
          </a>
        </div>
        <Link href="/projects" className="tm-btn tm-line self-start">
          <Tx k="projects.viewAll" />
        </Link>
      </div>
    </section>
  )
}
