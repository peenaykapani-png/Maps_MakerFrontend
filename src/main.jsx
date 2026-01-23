import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { UserProvider } from './Context/UserContext.jsx';
import { MapProvider } from './Context/MapContext.jsx';

createRoot(document.getElementById('root')).render(
  <GoogleOAuthProvider clientId="494186128711-lpjbvqa9e464dbc8bqffb2kvbvgjabmg.apps.googleusercontent.com">

    <MapProvider>
      <UserProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </UserProvider>
    </MapProvider>
  </GoogleOAuthProvider>
);
