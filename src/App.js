import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MagicalLandingPage from './MagicalLandingPage'
import MagicalKidsWebsite from './MagicalKidsWebsite'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MagicalLandingPage />} />
        <Route path="/explore" element={<MagicalKidsWebsite />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App