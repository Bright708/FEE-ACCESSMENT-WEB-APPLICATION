import { Route, Routes } from 'react-router'
import SiteLayout from './components/SiteLayout.jsx'
import ComingSoon from './pages/ComingSoon.jsx'
import Home from './pages/Home.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout masthead="large" />}>
        <Route index element={<Home />} />
      </Route>
      <Route element={<SiteLayout masthead="small" />}>
        <Route path="fees" element={<ComingSoon title="Fees by hostel" />} />
        <Route path="letter" element={<ComingSoon title="Write a letter" />} />
        <Route path="privacy" element={<ComingSoon title="Privacy" />} />
        <Route path="*" element={<ComingSoon title="Page not found" status="This page does not exist." />} />
      </Route>
    </Routes>
  )
}
