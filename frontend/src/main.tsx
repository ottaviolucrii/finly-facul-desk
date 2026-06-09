import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Register from './components/Register'; // Importando o componente ajustado [cite: 1157]

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Register /> {}
  </StrictMode>,
);