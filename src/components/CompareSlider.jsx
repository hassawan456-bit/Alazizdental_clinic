import { useState } from 'react'
import { MoveHorizontal } from 'lucide-react'

function ImageOrPlaceholder({ src, alt, label, className }) {
  const [loaded, setLoaded] = useState(Boolean(src))
  return <div className={`compare-layer ${className}`}>
    <div className="compare-placeholder"><span>{label} photo</span><small>Clinic-approved photo coming soon</small></div>
    {src && <img src={src} alt={alt} loading="lazy" onLoad={() => setLoaded(true)} onError={(event) => { setLoaded(false); event.currentTarget.style.display = 'none' }} style={{ opacity: loaded ? 1 : 0 }} />}
  </div>
}

export default function CompareSlider({ result }) {
  const [position, setPosition] = useState(50)
  const [comparisonLoaded, setComparisonLoaded] = useState(false)
  return <article className="result-card">
    {result.comparisonImage ? <div className="compare-frame compare-frame-static">
      <img src={result.comparisonImage} alt={result.imageAlt || `Before and after example for ${result.title}`} loading="lazy" onLoad={() => setComparisonLoaded(true)} onError={(event) => { event.currentTarget.style.display = 'none' }} />
      <span className="compare-static-note">External before & after example</span>
      {!comparisonLoaded && <div className="compare-placeholder"><span>Example photo</span><small>Image source temporarily unavailable</small></div>}
    </div> : <div className="compare-frame" style={{ '--compare': `${position}%` }}>
      <ImageOrPlaceholder src={result.after} alt={`${result.title} after treatment example`} label="After" className="compare-after" />
      <ImageOrPlaceholder src={result.before} alt={`${result.title} before treatment example`} label="Before" className="compare-before" />
      <span className="compare-label compare-label-before">Before</span><span className="compare-label compare-label-after">After</span>
      <span className="compare-divider"><MoveHorizontal size={15} /></span>
      <input type="range" min="0" max="100" value={position} aria-label={`Compare before and after examples for ${result.title}`} onChange={(event) => setPosition(Number(event.target.value))} />
    </div>}
    <div className="result-description"><span className="eyebrow">TREATMENT EXAMPLE</span><h3>{result.title}</h3><p>{result.description}</p><p className="result-credit">External example · Not an Al Aziz patient. Image: <a href={result.sourceUrl} target="_blank" rel="noreferrer">{result.imageCredit}</a> · <a href={result.licenseUrl} target="_blank" rel="noreferrer">{result.license}</a></p></div>
  </article>
}
