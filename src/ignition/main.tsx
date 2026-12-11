import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Ignition from './Ignition'
import './ignition.css'

createRoot(document.getElementById('root')!).render(<StrictMode><Ignition /></StrictMode>)
