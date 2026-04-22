import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter, Router, Routes} from 'react-router'

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <BrowserRouter>
    <Router>
      <Route path= "/" element = {<App />} />
      <Route path= "/home" element = {<Home />} />

    </Router>
    </BrowserRouter>
    
  </StrictMode>,
)
