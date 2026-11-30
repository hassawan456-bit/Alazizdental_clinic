import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react'
import { clinicConfig, whatsappLink } from '../config/clinicConfig.js'

export default function Hero() {
  return <section className="hero" id="home" data-side="left"><div className="hero-inner container"><div className="hero-copy">
    <span className="eyebrow"><span className="eyebrow-dot" /> A LITTLE MORE REASON TO SMILE</span>
    <h1>Thoughtful care.<br /><em>Confident smiles.</em></h1>
    <p>Gentle, modern dentistry that puts you at ease. From your first check-up to a smile refresh, you’re in caring hands.</p>
    <div className="hero-actions"><a className="button button-dark" href="#appointment">Plan your visit <ArrowRight size={17} /></a><a className="text-link" href={whatsappLink()} target="_blank" rel="noreferrer">Chat with our team <span>↗</span></a></div>
    <div className="hero-trust"><div className="trust-icon"><ShieldCheck size={19} /></div><span><strong>Care that feels personal</strong><small>Comfort first, at every visit</small></span><div className="trust-divider" /><div className="trust-icon"><Sparkles size={18} /></div><span><strong>Modern dentistry</strong><small>Thoughtful from start to finish</small></span></div>
  </div><div className="hero-tooth-space" aria-hidden="true" /></div><div className="hero-bottom container"><span>MADE FOR YOUR EVERYDAY SMILE</span><div><i /> GENERAL & FAMILY DENTISTRY <i /> COSMETIC CARE <i /> PREVENTIVE WELLNESS</div></div></section>
}
