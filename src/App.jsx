import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import Testimonials from './components/Testimonials.jsx'
import OnlineConsultation from './components/OnlineConsultation.jsx'
import DentistsPage from './components/DentistsPage.jsx'
import ResultsPage from './components/ResultsPage.jsx'
import Appointment from './components/Appointment.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import ToothScene from './components/ToothScene.jsx'

export default function App() {
  const [route, setRoute] = useState(window.location.hash)
  useEffect(() => {
    const syncRoute = () => setRoute(window.location.hash)
    window.addEventListener('hashchange', syncRoute)
    return () => window.removeEventListener('hashchange', syncRoute)
  }, [])
  const page = route === '#doctors' ? <DentistsPage /> : route === '#results' ? <ResultsPage /> : null
  return <>{route !== '#doctors' && <ToothScene />}<Header /><main>{page || <><Hero /><About /><Services /><OnlineConsultation /><WhyChooseUs /><Testimonials /><Appointment /><Contact /></>}</main><Footer /><WhatsAppButton /></>
}
