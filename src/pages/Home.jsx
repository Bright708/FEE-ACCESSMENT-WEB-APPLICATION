import ByTheNumbers from '../components/ByTheNumbers.jsx'
import HowItWorks from '../components/HowItWorks.jsx'
import LeadStory from '../components/LeadStory.jsx'
import PrivacyNote from '../components/PrivacyNote.jsx'
import SiteFooter from '../components/SiteFooter.jsx'

export default function Home() {
  return (
    <>
      <main>
        <div className="grid gap-y-10 border-b border-ink pt-8 pb-10 lg:grid-cols-[minmax(0,1fr)_330px]">
          <LeadStory />
          <ByTheNumbers />
        </div>
        <HowItWorks />
        <PrivacyNote />
      </main>
      <SiteFooter />
    </>
  )
}
