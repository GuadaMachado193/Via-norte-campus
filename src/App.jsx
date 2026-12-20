import { useState } from 'react'
import TopBar from './components/TopBar'
import Header from './components/Header'
import Hero from './components/Hero'
import AdmissionBand from './components/AdmissionBand'
import Offer from './components/Offer'
import Popular from './components/Popular'
import Trust from './components/Trust'
import Mba from './components/Mba'
import Faq from './components/Faq'
import FinalCta from './components/FinalCta'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'

export default function App() {
  // El tipo y el programa elegidos viven acá para que cualquier tarjeta
  // de la página pueda preseleccionarlos en el formulario.
  const [type, setType] = useState('associate')
  const [program, setProgram] = useState('')

  const choose = (newType, newProgram) => {
    setType(newType)
    setProgram(newProgram)
  }

  const changeType = (newType) => {
    setType(newType)
    setProgram('')
  }

  return (
    <div className="font-sans text-slate-900 antialiased">
      <TopBar />
      <Header />
      <main>
        <Hero type={type} program={program} onTypeChange={changeType} onProgramChange={setProgram} />
        <AdmissionBand />
        <Offer onChoose={choose} />
        <Popular onChoose={choose} />
        <Trust />
        <Mba onChoose={choose} />
        <Faq />
        <FinalCta program={program} />
      </main>
      <Footer />
      <WhatsAppFloat program={program} />
    </div>
  )
}
