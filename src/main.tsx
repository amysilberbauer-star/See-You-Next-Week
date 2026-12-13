import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { SITE } from './data/site';
import { LanguageProvider } from './i18n';
import { UserProvider } from './state/user';
import './styles.css';

document.title = SITE.name;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <UserProvider>
        <App />
      </UserProvider>
    </LanguageProvider>
  </StrictMode>,
);
