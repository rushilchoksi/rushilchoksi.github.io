import { archivedProjects, chronology, selectedProjects, site, writing } from './lib/content'
import { pages, sectionPages } from './lib/pages'
import type { Page } from './lib/pages'

function PrimaryNav({ page }: { page: Page }) {
  return (
    <nav aria-label="Primary">
      <ul className="link-list entries" role="list">
        {sectionPages.map((section) => {
          const { label, path } = pages[section]
          return (
            <li key={section} id={page === 'home' ? section : undefined}>
              <a href={path} aria-current={page === section ? 'page' : undefined}>{label}</a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function Projects() {
  return (
    <>
      <section aria-labelledby="selected-work">
        <h2 id="selected-work">Selected work</h2>
        <div className="project-list">
          {selectedProjects.map(({ title, context, description }) => (
            <article key={title}>
              <h3>{title}</h3>
              <p className="note"><em>{context}</em></p>
              <p className="project-description">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="earlier-projects">
        <h2 id="earlier-projects">Earlier projects</h2>
        <ul className="entries" role="list">
          {archivedProjects.map(({ title, href }) => (
            <li key={title}><a href={href} target="_blank" rel="noreferrer">{title}</a></li>
          ))}
        </ul>
      </section>
    </>
  )
}

function Experience() {
  return (
    <ul className="entries" role="list">
      {chronology.map(({ title, detail, marker }) => (
        <li key={title}>
          <h2 className="entry-title">{title} <em className="note">{marker}</em></h2>
          <p>{detail}</p>
        </li>
      ))}
    </ul>
  )
}

function Writing() {
  return (
    <ul className="entries" role="list">
      {writing.map(({ title, publication, href }) => (
        <li key={href}>
          <a href={href} target="_blank" rel="noreferrer">{title}</a>
          <p className="note"><em>{publication}</em></p>
        </li>
      ))}
    </ul>
  )
}

function Contact() {
  return (
    <ul className="entries" role="list" aria-label="Contact options">
      {site.profiles.map(({ label, href }) => (
        <li key={href}><a href={href} target="_blank" rel="noreferrer">{label}</a></li>
      ))}
    </ul>
  )
}

const sections = { projects: Projects, experience: Experience, writing: Writing, contact: Contact }

export default function App({ page }: { page: Page }) {
  if (page === 'home') {
    return (
      <main className="home" id="current">
        <h1 id="origin">{site.name}</h1>
        <p className="introduction" id="about">{site.introduction}</p>
        <p className="note"><em>{site.location}</em></p>
        <PrimaryNav page={page} />
      </main>
    )
  }

  const Section = sections[page]
  return (
    <>
      <a className="skip-link" href="#current">Skip to content</a>

      <header className="masthead">
        <a href={pages.home.path}>{site.name}</a>
        <PrimaryNav page={page} />
      </header>

      <main className="page" id="current" tabIndex={-1}>
        <h1>{pages[page].label}</h1>
        <div className="page-content"><Section /></div>
      </main>
    </>
  )
}
