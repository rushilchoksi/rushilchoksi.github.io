import { site } from './content.ts'

export const siteOrigin = 'https://rushilchoksi.us'

export const pages = {
  home: {
    path: '/',
    label: 'Home',
    description: 'Rushil Choksi works on security at Aurelian, which builds AI for 911 dispatch centers. Based in Seattle, WA.',
  },
  experience: {
    path: '/experience/',
    label: 'Experience',
    description: 'Rushil Choksi’s experience in software security and engineering.',
  },
  writing: {
    path: '/writing/',
    label: 'Writing',
    description: 'Articles by Rushil Choksi on security and machine learning.',
  },
  projects: {
    path: '/projects/',
    label: 'Projects',
    description: 'Selected work and earlier projects by Rushil Choksi.',
  },
  contact: {
    path: '/contact/',
    label: 'Contact',
    description: 'Find Rushil Choksi on LinkedIn, GitHub, and Medium.',
  },
} as const

export type Page = keyof typeof pages
export const sectionPages = ['experience', 'writing', 'projects', 'contact'] as const

export function pageForPath(pathname: string): Page | undefined {
  const path = pathname.endsWith('/') ? pathname : pathname + '/'
  return (Object.keys(pages) as Page[]).find((page) => pages[page].path === path)
}

export function applyPageMetadata(document: string, page: Page): string {
  const { label, description, path } = pages[page]
  const metadata = { TITLE: `${label} • ${site.name}`, DESCRIPTION: description, URL: siteOrigin + path }

  const template = page === 'home' ? document : document.replace('<body>', '<body class="inner-page">')
  return template.replace(/__PAGE_(TITLE|DESCRIPTION|URL)__/g, (_, field: keyof typeof metadata) =>
    metadata[field].replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;'),
  )
}
