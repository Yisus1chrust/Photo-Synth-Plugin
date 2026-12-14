import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import './utils/safeJson';
import App from './App.tsx';
import ViewportScaler from './ViewportScaler.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ViewportScaler>
      <App />
    </ViewportScaler>
  </StrictMode>,
);
