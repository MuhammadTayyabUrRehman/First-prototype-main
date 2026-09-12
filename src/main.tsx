import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const path = window.location.pathname.replace(/\/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '') || '/'
const app = (
  <StrictMode>
    <App path={path} />
  </StrictMode>
)
const root = document.getElementById('root')!
if (root.hasChildNodes() && root.dataset.route === path) hydrateRoot(root, app)
else createRoot(root).render(app)
