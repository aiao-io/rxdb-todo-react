import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AiaoRxProvider } from '@aiao/rx-react';
import { App } from './App';
import { getRx } from './todo';
import './index.css';

const db = getRx();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AiaoRxProvider db={db}>
      <App />
    </AiaoRxProvider>
  </StrictMode>
);
