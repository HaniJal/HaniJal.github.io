import '@fontsource-variable/instrument-sans'
import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource/ibm-plex-mono/500.css'
import './styles.css'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { Home } from './pages/Home'
import { Resume } from './pages/Resume'

const root = document.getElementById('root')!
const page = root.dataset.page === 'resume' ? <Resume /> : <Home />

// Built pages already contain HTML. The dev server starts empty.
if (root.firstElementChild) hydrateRoot(root, page)
else createRoot(root).render(page)
