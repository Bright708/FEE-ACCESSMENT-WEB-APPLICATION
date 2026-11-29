import { Route, Routes } from 'react-router'
import SiteLayout from './components/SiteLayout.jsx'
import ComingSoon from './pages/ComingSoon.jsx'
import Home from './pages/Home.jsx'
import Letter from './pages/Letter.jsx'
import Privacy from './pages/Privacy.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout masthead="large" />}>
        <Route index element={<Home />} />
      </Route>
      <Route element={<SiteLayout masthead="small" />}>
        <Route path="fees" element={<ComingSoon title="Fees by hostel" />} />
        <Route path="letter" element={<Letter />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="*" element={<ComingSoon title="Page not found" status="This page does not exist." />} />
      </Route>
    </Routes>
  )
}
