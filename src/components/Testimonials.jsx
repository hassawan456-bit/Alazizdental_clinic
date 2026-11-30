import { ArrowUpRight, Heart } from 'lucide-react'
import { clinicConfig } from '../config/clinicConfig.js'

export default function Testimonials() {
  return (
    <section className="section testimonials-section" data-side="right" aria-labelledby="feedback-title">
      <div className="container">
        <div className="feedback-panel">
          <div className="feedback-mark" aria-hidden="true"><Heart size={20} /></div>
          <span className="eyebrow">YOUR EXPERIENCE MATTERS</span>
          <h2 id="feedback-title">Visited us? Tell Google <em>how we did.</em></h2>
          <p>Your review helps people in Karachi find our clinic. The button opens Al Aziz Dental Clinic on Google, where you can write and submit your review.</p>
          <a className="button button-dark" href={clinicConfig.googleReviewUrl} target="_blank" rel="noopener noreferrer">
            Write a Google review <ArrowUpRight size={17} />
          </a>
          <small>Google reviews are submitted and published through Google.</small>
        </div>
      </div>
    </section>
  )
}
