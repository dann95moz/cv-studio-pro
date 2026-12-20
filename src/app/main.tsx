import React from 'react';
import ReactDOM from 'react-dom/client';
import { i18nReady } from '../i18n/config';
import { App } from './App';
import { ThemeContextProvider } from '../theme/ThemeContext';
import { ErrorBoundary } from '../components/common/ErrorBoundary';

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  // Wait for the detected locale to load (a single small chunk) before first paint.
  i18nReady.finally(() => {
    root.render(
      <React.StrictMode>
        <ThemeContextProvider>
          <ErrorBoundary>
            <App />
          </ErrorBoundary>
        </ThemeContextProvider>
      </React.StrictMode>
    );
  });
}
