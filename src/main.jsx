import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ArticleCard from './components/zadanie3.jsx'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <h2>3 zadanie</h2>
    <ArticleCard />
    <ArticleCard />
    <ArticleCard />
    <h2>koniec 3 zadania i początek 4 zadania</h2>
    <App />
    <h2>koniec 4 zadania</h2>
  </StrictMode>,
)
