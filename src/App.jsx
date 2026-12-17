import { useEffect, useRef } from 'react'
import { useRoute } from './router.js'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Home from './views/Home.jsx'
import Projects from './views/Projects.jsx'
import About from './views/About.jsx'
import Playground from './views/Playground.jsx'

const VIEWS = {
  '/': { title: 'Alessandra Mangune | Portfolio', View: Home },
  '/projects': { title: 'Projects | Alessandra Mangune', View: Projects },
  '/about': { title: 'About | Alessandra Mangune', View: About },
  '/playground': { title: 'Playground | Alessandra Mangune', View: Playground },
}

export default function App() {
  const route = useRoute()
  const mainRef = useRef(null)
  const firstRender = useRef(true)
  const { title, View } = VIEWS[route]

  useEffect(() => {
    document.title = title
    window.scrollTo(0, 0)
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    mainRef.current?.focus({ preventScroll: true })
  }, [route, title])

  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          mainRef.current?.focus()
        }}
      >
        Skip to content
      </a>
      <Nav route={route} />
      <main key={route} ref={mainRef} id="main" tabIndex={-1} className="view">
        <View />
      </main>
      <Footer />
    </>
  )
}