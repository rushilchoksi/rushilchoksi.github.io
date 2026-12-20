import { renderToString } from 'react-dom/server'
import App from './App'
import type { Page } from './lib/pages'

export { applyPageMetadata, pages } from './lib/pages'

export function render(page: Page) {
  return renderToString(<App page={page} />)
}
