import { ArrowLeft } from 'lucide-react'
import { clinicConfig } from '../config/clinicConfig.js'
import CompareSlider from './CompareSlider.jsx'

export default function ResultsPage() {
  return <section className="directory-page results-page"><div className="container">
    <a className="back-link" href="#home"><ArrowLeft size={16} /> Back to home</a>
    <div className="directory-heading">
      <span className="eyebrow">BEFORE & AFTER EXAMPLES</span>
      <h1>Every smile has<br />its own <em>story.</em></h1>
      <p>Illustrative examples of common dental treatments. Every smile and treatment plan is different.</p>
    </div>
    <div className="results-grid">{clinicConfig.smileResults.map((result, index) => <CompareSlider result={result} key={`${result.title}-${index}`} />)}</div>
    <details className="results-credits"><summary>Image credits</summary><ul>{clinicConfig.smileResults.filter(result => result.imageCredit).map(result => <li key={result.title}><strong>{result.title}:</strong> <a href={result.sourceUrl} target="_blank" rel="noreferrer">{result.imageCredit}</a> · <a href={result.licenseUrl} target="_blank" rel="noreferrer">{result.license}</a></li>)}</ul></details>
  </div></section>
}
