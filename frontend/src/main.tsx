import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Routes, Route, HashRouter } from 'react-router-dom';
/* import AuthCheck from './components/auth/AuthCheck'; */
import Principal from './pages/principal/Principal';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <Routes>
        {/*         <Route path="/" element={<AuthCheck />} /> */}
        <Route path="/" element={<Principal />} />
        <Route path="/principal" element={<Principal />} />
        <Route path="*" element={<div className="not-found">404 - Página não encontrada</div>} />
      </Routes>
    </HashRouter>
  </StrictMode >
);