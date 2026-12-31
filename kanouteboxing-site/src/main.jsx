import React from 'react';
import {createRoot,hydrateRoot} from 'react-dom/client';
import './style.css';
import App from './App.jsx';

const root=document.getElementById('root');
// En ligne, le HTML est déjà dans la page (voir vite.config.js) : React le reprend tel quel.
if(root.hasChildNodes()) hydrateRoot(root,<App/>);
else createRoot(root).render(<App/>);
