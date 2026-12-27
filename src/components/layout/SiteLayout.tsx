import { Outlet } from 'react-router-dom'
import { WarmAtmosphere } from '@/components/fx/WarmAtmosphere'
import { RouteSeo } from '@/components/seo/RouteSeo'
import { Footer } from './Footer'
import { Header } from './Header'

export function SiteLayout() {
  return (
    <>
      <RouteSeo />
      <WarmAtmosphere />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
