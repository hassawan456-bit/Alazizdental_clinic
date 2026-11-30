import { ArrowUpRight, Sparkles, Brush, Activity, CircleDot, AlignCenter, Stethoscope, Gem, ScanFace } from 'lucide-react'
const services = [
  { name: 'Teeth whitening', desc: 'A brighter smile, with a plan tailored to you.', icon: Sparkles, image: 'teeth-whitening.jpg' },
  { name: 'Cleaning & scaling', desc: 'A fresh, healthy-feeling foundation for your smile.', icon: Brush, image: 'dental-cleaning.jpg' },
  { name: 'Root canal care', desc: 'Relief-focused treatment to help save your tooth.', icon: Activity, image: 'root-canal.jpg' },
  { name: 'Dental implants', desc: 'Explore lasting options to restore your smile.', icon: CircleDot, image: 'dental-implants.jpg' },
  { name: 'Braces & alignment', desc: 'Personal guidance for a straighter smile.', icon: AlignCenter, image: 'braces.jpg' },
  { name: 'General dentistry', desc: 'Everyday check-ups and care for the whole family.', icon: Stethoscope, image: 'general-dentistry.jpg' },
  { name: 'Transparent Braces', desc: 'Clear aligners offer a discreet option for straightening teeth.', icon: ScanFace, image: 'clear-aligners.jpg' },
  { name: 'Zirconia teeth', desc: 'Strong, natural-looking zirconia crowns for tooth restoration.', icon: Gem, image: 'zirconia-teeth.jpg' },
]
export default function Services() { return <section className="section services-section" id="services" data-side="center"><div className="container"><div className="section-heading"><div><span className="eyebrow">CARE FOR EVERY CHAPTER</span><h2>Small steps. <em>Healthier smiles.</em></h2></div><p>From everyday check-ups to a little extra confidence, find care that feels right for you.</p></div><div className="services-grid">{services.map(({ name, desc, icon: Icon, image }, i) => <article className="service-card" key={name}><div className="service-photo"><img className={image === 'zirconia-teeth.jpg' ? 'service-image-zoom' : undefined} src={`/images/${image}`} alt={`${name} dental care`} loading="lazy" /><span className="service-number">0{i + 1}</span></div><div className="service-info"><span className="service-icon"><Icon size={17} /></span><h3>{name}</h3><p>{desc}</p><a href="#appointment" aria-label={`Ask us about ${name}`}>Ask us about this <ArrowUpRight size={15} /></a></div></article>)}</div></div></section> }
