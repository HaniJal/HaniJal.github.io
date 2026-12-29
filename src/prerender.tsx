import { renderToString } from 'react-dom/server'
import { Home } from './pages/Home'
import { Resume } from './pages/Resume'

export const pages = {
  'index.html': () => renderToString(<Home />),
  'resume/index.html': () => renderToString(<Resume />),
}
