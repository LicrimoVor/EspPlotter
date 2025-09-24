import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './app/App';

import { LicenseInfo } from '@mui/x-license';
import { ThemeProvider, createTheme } from '@mui/material';

LicenseInfo.setLicenseKey(
    'e0d9bb8070ce0054c9d9ecb6e82cb58fTz0wLEU9MzI0NzIxNDQwMDAwMDAsUz1wcmVtaXVtLExNPXBlcnBldHVhbCxLVj0y',
);

const dark = createTheme({
    palette: {
        mode: 'dark',
    },
});

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
    <ThemeProvider theme={dark}>
        <App />
    </ThemeProvider>,
);
