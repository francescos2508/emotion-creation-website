import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.css';
import App from './App.jsx';
import siteConfig from './config/siteConfig';
import './i18n';

const root = document.documentElement;

root.style.setProperty('--primary', siteConfig.theme.primary);
root.style.setProperty('--secondary', siteConfig.theme.secondary);
root.style.setProperty('--background', siteConfig.theme.background);
root.style.setProperty('--text', siteConfig.theme.text);
root.style.setProperty('--muted', siteConfig.theme.muted);
root.style.setProperty('--accent', siteConfig.theme.accent);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
