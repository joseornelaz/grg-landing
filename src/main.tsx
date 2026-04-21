import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { CssBaseline, ThemeProvider } from '@mui/material'
import theme from './styles/theme.tsx'
import { StyledEngineProvider } from '@mui/material/styles'
import { RouterProvider } from 'react-router-dom'
import { AppRouting as router } from './AppRouting';

export function AppWrapper() {
  return (<ThemeProvider theme={theme}>
      <CssBaseline />
      <StyledEngineProvider injectFirst>
            <RouterProvider router={router} />
      </StyledEngineProvider>
  </ThemeProvider>);
}

const container = document.getElementById('root')!;
let root = (container as any)._reactRoot;

if (!root) {
  root = createRoot(container);
  (container as any)._reactRoot = root;
}

root.render(
  <StrictMode>
    <AppWrapper />
  </StrictMode>,
);
