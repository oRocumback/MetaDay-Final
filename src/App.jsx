import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './Pages/Header'
import Home from './Pages/Home/Home'
import Sobre from './Pages/Sobre/Sobre'
import Programacao from './Pages/Programação/Programação'
import Footer from './Pages/Footer'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/programacao" element={<Programacao />} />
        </Routes>
        <Footer/>
      </div>
    </BrowserRouter>
  )
}

export default App
