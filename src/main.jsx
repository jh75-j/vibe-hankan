import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Footer from './components/Footer.jsx'
import './styles/theme.css'
import './styles/global.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      {/* 모든 화면 맨 아래에 나오도록 Routes 바깥에 둔다. */}
      <Footer />
    </HashRouter>
  </StrictMode>,
)
