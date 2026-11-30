import { ArrowLeft, ArrowUpRight, Instagram } from 'lucide-react'
import { clinicConfig } from '../config/clinicConfig.js'

export default function ResultsPage() {
  return <section className="directory-page results-page"><div className="container">
    <a className="back-link" href="#home"><ArrowLeft size={16} /> Back to home</a>
    <div className="directory-heading">
      <span className="eyebrow">SMILE STORIES & CLINIC UPDATES</span>
      <h1>Follow along on <em>Instagram.</em></h1>
      <p>Visit our Instagram profile for updates and a closer look at Al Aziz Dental Clinic.</p>
      <a className="button button-dark" href={clinicConfig.socials.Instagram} target="_blank" rel="noopener noreferrer">
        <Instagram size={17} /> Visit our Instagram <ArrowUpRight size={17} />
      </a>
      <p className="results-edit-note">Patient photos are shared by the clinic with permission.</p>
    </div>
  </div></section>
}
