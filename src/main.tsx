import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './v3.css'
import App from './App.tsx'
import SelectedParticipantsPage from './pages/SelectedParticipantsPage.tsx'
import WinnersPage from './pages/WinnersPage.tsx'

const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';

const Page =
  currentPath === '/selected-participants'
    ? SelectedParticipantsPage
    : currentPath === '/winners'
      ? WinnersPage
      : App;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
