import { Outlet } from 'react-router'
import SiteHeader from './SiteHeader.jsx'

export default function SiteLayout({ masthead }) {
  return (
    <div className="mx-auto max-w-[1160px] px-6 print:max-w-none print:px-0">
      <SiteHeader masthead={masthead} />
      <Outlet />
    </div>
  )
}
