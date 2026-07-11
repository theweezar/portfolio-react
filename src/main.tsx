import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { TemplateThemeProvider } from './context/TemplateThemeContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TemplateThemeProvider>
      <App />
    </TemplateThemeProvider>
  </StrictMode>,
)
