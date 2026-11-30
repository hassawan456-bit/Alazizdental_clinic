import { ArrowLeft } from 'lucide-react'
import { clinicConfig } from '../config/clinicConfig.js'
import CompareSlider from './CompareSlider.jsx'

export default function ResultsPage() {
  return <section className="directory-page results-page"><div className="container"><a className="back-link" href="#home"><ArrowLeft size={16} /> Back to home</a><div className="directory-heading"><span className="eyebrow">BEFORE & AFTER EXAMPLES</span><h1>Every smile has<br />its own <em>story.</em></h1><p>These licensed examples are from external sources, not Al Aziz Dental Clinic patients. Treatment outcomes vary by patient.</p></div><div className="results-grid">{clinicConfig.smileResults.map((result, index) => <CompareSlider result={result} key={`${result.title}-${index}`} />)}</div><p className="results-edit-note">Each image links to its original source and license. Replace these examples with clinic-approved patient photos whenever they are available.</p></div></section>
}
