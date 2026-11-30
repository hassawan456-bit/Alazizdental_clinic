import { ArrowUpRight, Clock3, MapPin, Phone, Mail } from 'lucide-react'
import { clinicConfig, whatsappLink } from '../config/clinicConfig.js'

const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent('W53Q+FV3, Karachi, Pakistan')}&output=embed`

export default function Contact() {
  return <section className="section contact-section" id="contact" data-side="right">
    <div className="container">
      <div className="section-heading contact-heading">
        <div><span className="eyebrow">WE’RE HERE WHEN YOU NEED US</span><h2>Come say <em>hello.</em></h2></div>
        <a className="button button-outline" href={whatsappLink()} target="_blank" rel="noreferrer">Message on WhatsApp <ArrowUpRight size={16} /></a>
      </div>
      <div className="contact-grid">
        <div className="contact-details">
          <div className="contact-item"><span className="contact-icon"><MapPin /></span><span><small>FIND THE CLINIC</small><strong>{clinicConfig.address}</strong><a href={clinicConfig.mapsUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={14} /></a></span></div>
          <div className="contact-item"><span className="contact-icon"><Phone /></span><span><small>GIVE US A CALL</small><a className="contact-strong" href={`tel:${clinicConfig.phone.replace(/[\s()-]/g, '')}`}>{clinicConfig.phone}</a></span></div>
          {clinicConfig.email && <div className="contact-item"><span className="contact-icon"><Mail /></span><span><small>SEND US A NOTE</small><a className="contact-strong" href={`mailto:${clinicConfig.email}`}>{clinicConfig.email}</a></span></div>}
          <div className="contact-hours"><span className="contact-icon"><Clock3 /></span><div><small>WHEN WE’RE OPEN</small>{clinicConfig.hours.map(({ days, time }) => <div className="hours-row" key={days}><span>{days}</span><strong>{time}</strong></div>)}</div></div>
        </div>
        <div className="map-card">
          <iframe className="map-embed" src={mapEmbedUrl} title={`Map showing ${clinicConfig.name} in Karachi`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          <span className="map-caption">GOOGLE MAPS · KARACHI</span>
          <a className="map-overlay" href={clinicConfig.mapsUrl} target="_blank" rel="noreferrer"><span className="map-pin"><MapPin size={19} /></span><span><strong>Get directions</strong><small>{clinicConfig.address}</small></span><ArrowUpRight size={17} /></a>
        </div>
      </div>
    </div>
  </section>
}
