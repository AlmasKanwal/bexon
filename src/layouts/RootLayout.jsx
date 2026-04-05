import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Preloader from '../components/Preloader.jsx'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import ScrollProgress from '../components/ScrollProgress.jsx'
import Cursor from '../components/Cursor.jsx'

export default function RootLayout() {
  const [ready, setReady] = useState(false)

  return (
    <>
      <Cursor />
      {!ready && <Preloader onComplete={() => setReady(true)} />}
      <ScrollProgress />
      <Navbar />
      <main style={{ opacity: ready ? 1 : 0, transition: 'opacity 0.5s 0.1s' }}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
