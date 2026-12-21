import { useCallback, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { MotionConfig } from 'motion/react'
import { ContactForm, type ContactRequest } from './components/ContactForm'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { PrivacyModal } from './components/PrivacyModal'
import { Process } from './components/Process'
import { Projects } from './components/Projects'
import { Services } from './components/Services'
import { SkipLink } from './components/SkipLink'

export default function App() {
  const [request, setRequest] = useState<ContactRequest | undefined>()
  const [privacyOpen, setPrivacyOpen] = useState(false)

  const requestTipo = useCallback((tipo: string) => {
    setRequest((current) => ({ tipo, nonce: (current?.nonce ?? 0) + 1 }))
  }, [])

  const openPrivacy = useCallback(() => setPrivacyOpen(true), [])
  const closePrivacy = useCallback(() => setPrivacyOpen(false), [])

  return (
    <MotionConfig reducedMotion="user">
      <SkipLink />

      <Navbar />

      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Services onRequestTipo={requestTipo} />
        <Projects onRequestTipo={requestTipo} />
        <Process />
        <ContactForm request={request} onOpenPrivacy={openPrivacy} />
      </main>

      <Footer onOpenPrivacy={openPrivacy} />
      <PrivacyModal open={privacyOpen} onClose={closePrivacy} />
      <Analytics />
    </MotionConfig>
  )
}
