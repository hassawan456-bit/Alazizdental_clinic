import { ArrowUpRight, MessageCircle, Video } from 'lucide-react'
import { clinicConfig, whatsappLink } from '../config/clinicConfig.js'

const steps = [
  ['01', 'Send your request', 'Tell us you would like to arrange an online consultation.'],
  ['02', 'We’ll get in touch', 'Our team will message you to discuss a suitable time and any details.'],
  ['03', 'Meet online', 'Once confirmed, your consultation will take place by WhatsApp video call.'],
]

export default function OnlineConsultation() {
  return <section className="section online-section" id="online-consultation" data-side="left"><div className="container online-layout">
    <div className="online-copy"><span className="eyebrow">CARE, WHEREVER YOU ARE</span><h2>Let’s talk about<br />your smile <em>online.</em></h2><p>Start with a friendly conversation from wherever you are. Message our team to ask about an online consultation and we’ll help arrange the next step.</p><a className="button button-dark" href={whatsappLink(clinicConfig.onlineConsultationMessage)} target="_blank" rel="noreferrer">Request an online consultation <ArrowUpRight size={17} /></a><p className="online-note">The clinic will confirm availability and details with you. An online consultation may not replace an in-person examination.</p></div>
    <div className="online-panel"><div className="online-panel-icon"><Video size={23} /></div><span className="eyebrow">A SIMPLE THREE-STEP START</span>{steps.map(([number, title, text]) => <article className="online-step" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}<a className="online-message-link" href={whatsappLink(clinicConfig.onlineConsultationMessage)} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Message us on WhatsApp</a></div>
  </div></section>
}
