import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PageBackground from './components/PageBackground'
import Beranda from './pages/Beranda'
import JelajahiGym from './pages/JelajahiGym'

export default function App() {
  return (
    <div className="relative isolate flex min-h-screen flex-col">
      <PageBackground />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Beranda />} />
          <Route path="/jelajahi-gym" element={<JelajahiGym />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}