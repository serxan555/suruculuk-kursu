import '@fontsource-variable/manrope';
import '@fontsource-variable/plus-jakarta-sans';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles/index.css';

const rootElement = document.getElementById('root');
const routerBasename = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/';

if (!rootElement) {
  throw new Error('Tətbiq üçün #root elementi tapılmadı.');
}

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter basename={routerBasename}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
