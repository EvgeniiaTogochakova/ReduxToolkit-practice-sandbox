import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { Provider } from 'react-redux';
import { worker } from '@/api/server';
import { fetchSellers } from '@/parts/sellers/sellersSlice';
import { store } from '@/app/store';

async function main() {
  await worker.start({ onUnhandledRequest: 'bypass' });

  store.dispatch(fetchSellers());

  let container = document.getElementById('root');

  if (!container) {
    container = document.createElement('div');
    container.id = 'root';
    document.appendChild(container);
  }

  createRoot(container).render(
    <StrictMode>
      <Provider store={store}>
        <App />
      </Provider>
    </StrictMode>,
  );
}

main();
