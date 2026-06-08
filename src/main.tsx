import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import { defineCustomElements } from '@jobtarget/sourcer-components/loader'
import { defineCustomElements as defineBaseElements } from '@jobtarget/base-ui/loader'
import './index.css'
import App from './App.tsx'


// defineCustomElements();
defineBaseElements();
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
