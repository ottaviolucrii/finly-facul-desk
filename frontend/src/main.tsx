import React from 'react';
import ReactDOM from 'react-dom/client';
import { createTheme, ThemeProvider, CssBaseline } from '@mui/material';
import CreateAccount from './components/CreateAccount';
import Register from './components/Register';
import Login from './components/Login';
import CreateCategory from './components/CreateCategory';

// Cria um tema básico para o MUI
const theme = createTheme();

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CreateCategory />
    </ThemeProvider>
  </React.StrictMode>
);