import { createContext, use } from 'react'

export const RouterContext = createContext(null)

/** Current { pathname, search, hash, key, action }. */
export function useLocation() {
  return use(RouterContext).location
}

/** navigate('/path?query#hash', { replace }) */
export function useNavigate() {
  return use(RouterContext).navigate
}
