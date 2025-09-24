import { BrowserRouter } from 'react-router-dom';

import { ConnectWsProvider } from './providers/ConnectWsProvider';
import { ContextProvider } from './providers/ContextProvider';
import { Router } from './route/router';
import { ThemeProvider } from './providers/ThemeProvider';

import './App.css';

function App() {
    return (
        <ContextProvider>
            <ThemeProvider>
                <BrowserRouter>
                    <ConnectWsProvider>
                        <div className="App">
                            <Router />
                        </div>
                    </ConnectWsProvider>
                </BrowserRouter>
            </ThemeProvider>
        </ContextProvider>
    );
}

export default App;
