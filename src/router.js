import { useEffect, useState } from 'react'

//each view lives at a "#/path" address, such as "#/projects".
export const ROUTES = ['/', '/projects', '/about', '/playground']

function readRoute() {
  const path = window.location.hash.replace(/^#/, '') || '/'
  return ROUTES.includes(path) ? path : '/'
}

export function useRoute() {
  const [route, setRoute] = useState(readRoute)

  useEffect(() => {
    const onChange = () => setRoute(readRoute())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}