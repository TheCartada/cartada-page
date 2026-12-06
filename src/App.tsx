import { useCallback, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { ContactForm, type ContactRequest } from './components/ContactForm'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Process } from './components/Process'
import { Projects } from './components/Projects'
import { Services } from './components/Services'
import { SkipLink } from './components/SkipLink'

export default function App() {
  const [request, setRequest] = useState<ContactRequest | undefined>()

  const requestTipo = useCallback((tipo: string) => {
    setRequest((current) => ({ tipo, nonce: (current?.nonce ?? 0) + 1 }))
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <SkipLink />

      <Navbar />

      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Services />
        <Projects onRequestTipo={requestTipo} />
        <Process />
        <ContactForm request={request} />
      </main>

      <Footer />
    </MotionConfig>
  )
}
