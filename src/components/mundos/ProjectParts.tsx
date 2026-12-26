import Link from 'next/link'
import { type ProjectSite, splitTechnologies } from '@/lib/project-view'
import { Tx } from './Tx'

export function TechList({ techs }: { techs: ReturnType<typeof splitTechnologies>['techs'] }) {
  if (techs.length === 0) return null
  return (
    <ul className="w-tags">
      {techs.map((tech) => (
        <li key={tech.name}>{tech.url ? <a href={tech.url}>{tech.name}</a> : tech.name}</li>
      ))}
    </ul>
  )
}

export function ProjectButtons({ slug, site }: { slug?: string; site: ProjectSite | null }) {
  if (!slug && !site) return null
  return (
    <div className="w-btns">
      {slug && (
        <Link href={`/projects/${slug}`} className="tm-btn w-main">
          <Tx k="projects.viewProject" />
        </Link>
      )}
      {site && (
        <a href={site.href} className={`tm-btn ${slug ? '' : 'w-main'}`}>
          <span>
            <Tx k="mundos.projects.site" /> {site.host}
          </span>
        </a>
      )}
    </div>
  )
}
