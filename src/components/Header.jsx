import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { clinicConfig } from '../config/clinicConfig.js'

const links = [['About', '#about'], ['Services', '#services'], ['Our dentists', '#doctors'], ['Online consultation', '#online-consultation'], ['Results', '#results'], ['Contact', '#contact']]
export default function Header() {
  const [open, setOpen] = useState(false)
  return <header className="site-header"><div className="nav-wrap">
    <a className="brand" href="#home" aria-label={`${clinicConfig.name} home`}><span className="brand-mark"><img src={clinicConfig.logo} alt="" /></span><span>{clinicConfig.name}<small>SINCE 1984</small></span></a>
    <button className="menu-toggle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav className={open ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a className="button button-dark nav-cta" href="#appointment" onClick={() => setOpen(false)}>Book a visit <ArrowUpRight size={16} /></a></nav>
  </div></header>
}
