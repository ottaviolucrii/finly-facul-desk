import React from 'react';
import ReactDOM from 'react-dom/client';
import { createTheme, ThemeProvider, CssBaseline } from '@mui/material';
import CreateTransaction from './components/CreateTransaction';

// Cria um tema básico para o MUI
const theme = createTheme();

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CreateTransaction />
    </ThemeProvider>
  </React.StrictMode>
);