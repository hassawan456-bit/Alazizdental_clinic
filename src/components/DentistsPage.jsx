import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowUpRight, GraduationCap, Languages, Stethoscope, X } from 'lucide-react'
import { clinicConfig, whatsappLink } from '../config/clinicConfig.js'

export default function DentistsPage() {
  const [selectedPhoto, setSelectedPhoto] = useState(null)

  useEffect(() => {
    if (!selectedPhoto) return undefined
    const closeOnEscape = (event) => event.key === 'Escape' && setSelectedPhoto(null)
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [selectedPhoto])

  return <section className="directory-page"><div className="container">
    <a className="back-link" href="#home"><ArrowLeft size={16} /> Back to home</a>
    <div className="directory-heading"><span className="eyebrow">THE PEOPLE BEHIND YOUR CARE</span><h1>Meet our <em>dentists.</em></h1><p>Meet the dental professionals caring for Al Aziz Dental Clinic patients.</p></div>
    <div className="dentists-grid">{clinicConfig.dentists.map((dentist, index) => {
      const facts = [
        { label: 'QUALIFICATIONS', value: dentist.qualifications, Icon: GraduationCap },
        { label: 'EXPERIENCE', value: dentist.experience, Icon: Stethoscope },
        { label: 'LANGUAGES', value: dentist.languages, Icon: Languages },
      ].filter((fact) => fact.value)
      return <article className="dentist-profile" key={`${dentist.name}-${index}`}>
        <div className="dentist-photo"><button className="dentist-photo-open" type="button" onClick={() => setSelectedPhoto(dentist)} aria-label={`View full-size portrait of ${dentist.name}`}><img src={dentist.photo} alt={`Portrait of ${dentist.name}`} loading="lazy" style={{ objectPosition: dentist.name === 'Dr. Azhar M. Aziz' ? 'center 18%' : 'center 24%' }} onError={(event) => { event.currentTarget.style.display = 'none' }} /></button><div className="dentist-photo-placeholder"><Stethoscope size={28} /><span>Add dentist portrait</span><small>{dentist.photo}</small></div></div>
        <div className="dentist-info"><h2>{dentist.name}</h2><p className="dentist-specialty">{dentist.specialty}</p><p className="dentist-bio">{dentist.bio}</p>
          {facts.length > 0 && <div className="dentist-facts">{facts.map(({ label, value, Icon }) => <span key={label}><Icon size={17} /><span><small>{label}</small><strong>{value}</strong></span></span>)}</div>}
          <a className="button button-dark" href={whatsappLink(`Assalam-o-Alaikum ${clinicConfig.name}, I would like to ask about booking with ${dentist.name}.`)} target="_blank" rel="noreferrer">Ask about an appointment <ArrowUpRight size={16} /></a>
        </div>
      </article>
    })}</div>
  </div>{selectedPhoto && <div className="dentist-lightbox" role="dialog" aria-modal="true" aria-label={`${selectedPhoto.name} portrait`} onClick={() => setSelectedPhoto(null)}><button className="dentist-lightbox-close" type="button" onClick={() => setSelectedPhoto(null)} aria-label="Close photo"><X size={22} /></button><img src={selectedPhoto.photo} alt={`Full-size portrait of ${selectedPhoto.name}`} onClick={(event) => event.stopPropagation()} /></div>}</section>
}
