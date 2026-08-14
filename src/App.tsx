import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './LanguageContext';
import { ThemeProvider } from './ThemeContext';
import { MusicProvider } from './MusicContext';
import CoverPage from './pages/CoverPage';
import HomePage from './pages/HomePage';
import {
  COVER_PATH,
  COVER_PATH_RAW,
  HOME_PATH,
  HOME_PATH_RAW,
} from './routes';

export default function App() {
  return (
    // HashRouter, not BrowserRouter: GitHub Pages serves static files with no
    // rewrite rules, so a refresh on a deep path would 404.
    <HashRouter>
      <ThemeProvider>
        <LanguageProvider>
          <MusicProvider>
            <Routes>
              <Route path={COVER_PATH} element={<CoverPage />} />
              <Route path={COVER_PATH_RAW} element={<CoverPage />} />
              <Route path={HOME_PATH} element={<HomePage />} />
              <Route path={HOME_PATH_RAW} element={<HomePage />} />
              <Route path="*" element={<Navigate to={COVER_PATH} replace />} />
            </Routes>
          </MusicProvider>
        </LanguageProvider>
      </ThemeProvider>
    </HashRouter>
  );
}
