import { Heart, Microscope, ShieldCheck, HandHeart } from 'lucide-react'
const features = [
  { icon: Heart, title: 'People come first', text: 'We listen, answer questions and help you feel comfortable at every visit.' },
  { icon: Microscope, title: 'Modern approach', text: 'Thoughtful treatment options shaped around your needs and goals.' },
  { icon: ShieldCheck, title: 'Clean by design', text: 'Careful hygiene and sterilization practices are part of every appointment.' },
  { icon: HandHeart, title: 'Gentle, clear care', text: 'We explain each step and move at a pace that feels right for you.' },
]
export default function WhyChooseUs() { return <section className="section why-section" data-side="left"><div className="container why-layout"><div className="why-heading"><span className="eyebrow">A BETTER KIND OF VISIT</span><h2>Comfort is part<br />of the <em>treatment.</em></h2><p>Good dentistry is about more than teeth. It’s how you’re listened to, cared for and welcomed back.</p><a className="text-link" href="#appointment">Come meet us <span>↗</span></a></div><div className="feature-list">{features.map(({ icon: Icon, title, text }, i) => <article className="feature-item" key={title}><span className="feature-index">0{i + 1}</span><span className="feature-icon"><Icon size={20} /></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section> }
