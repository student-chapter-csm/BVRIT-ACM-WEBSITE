
import React from 'react';
import { createRoot } from 'react-dom/client';
import { HeroUIProvider } from '@heroui/react';
import App from './App';
import { ThemeProvider } from "./context/ThemeContext";
import '../src/styles/index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
    throw new Error("Could not find root element to mount to");
}

const root = createRoot(rootElement);
root.render(
    <React.StrictMode>
        <HeroUIProvider>
            <ThemeProvider>
                <App />
            </ThemeProvider>
        </HeroUIProvider>
    </React.StrictMode>
);
