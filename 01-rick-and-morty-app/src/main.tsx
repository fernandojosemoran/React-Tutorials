import './index.css';

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router';

import { CssBaseline, ThemeProvider } from '@mui/material';

import CharacterProvider from './apps/home/providers/character/CharacterProvider.tsx';
import routes from './routes.tsx';
import ManageCharacterViewStatesProvider from './apps/home/providers/characterView/manageCharacterViewStates/ManageCharacterViewStatesProvider.tsx';
import AuthProvider from './apps/auth/providers/authProvider/AuthProvider.tsx';

import materialTheme from './apps/shared/theme/theme.ts';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={materialTheme()}>
      <CssBaseline />
      <AuthProvider>
        <ManageCharacterViewStatesProvider>
          <CharacterProvider>
            <RouterProvider router={routes} />
          </CharacterProvider>
        </ManageCharacterViewStatesProvider>
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>
);
