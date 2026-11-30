import { useState } from 'react'
import { ArrowUpRight, CalendarDays, MessageCircle } from 'lucide-react'
import { clinicConfig, whatsappLink } from '../config/clinicConfig.js'
const services = ['Teeth whitening', 'Cleaning & scaling', 'Root canal care', 'Dental implants', 'Braces & alignment', 'General dentistry', 'Not sure yet']
export default function Appointment() {
  const [notice, setNotice] = useState('')
  function submitAppointment(event) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const data = new FormData(form)
    const dateInput = form.elements.date
    const selectedDate = new Date(`${data.get('date')}T12:00:00`)
    if (selectedDate.getDay() === 5) {
      dateInput.setCustomValidity('The clinic is closed on Fridays. Please choose another date.')
      form.reportValidity()
      return
    }
    dateInput.setCustomValidity('')
    const message = `${clinicConfig.appointmentRequestIntro}\n\nName: ${data.get('name')}\nPhone: ${data.get('phone')}\nEmail: ${data.get('email') || 'Not provided'}\nService: ${data.get('service')}\nPreferred date: ${data.get('date')}\nPreferred time: ${data.get('time')}\nAdditional message: ${data.get('message') || 'None'}`
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
    form.reset()
    dateInput.setCustomValidity('')
    setNotice('Your details have been cleared from this form. Please press Send in WhatsApp to submit your request; the clinic will contact you to confirm.')
  }
  const minDate = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)
  return <section className="section appointment-section" id="appointment" data-side="form-left"><div className="container appointment-layout"><div className="appointment-copy"><span className="eyebrow">YOUR NEXT STEP, MADE SIMPLE</span><h2>Let’s find a time<br />that <em>works for you.</em></h2><p>Tell us what you need. We’ll open WhatsApp with your appointment request, ready for you to send to our team.</p><div className="appointment-note"><MessageCircle size={19} /><span><strong>One last tap in WhatsApp</strong><small>Your request is not sent until you press Send. We’ll confirm your appointment with you.</small></span></div><span className="appointment-aside"><CalendarDays size={17} /> REQUEST A TIME, ANYTIME</span></div><form className="appointment-form" onSubmit={submitAppointment}><div className="form-top"><span className="eyebrow">REQUEST AN APPOINTMENT</span><span className="required-note">* REQUIRED</span></div><div className="form-grid"><label>Full name *<input name="name" autoComplete="name" placeholder="Your name" required /></label><label>Phone number *<input name="phone" type="tel" autoComplete="tel" placeholder="03XX XXXXXXX" required /></label><label className="full-field">Email address <span>(optional)</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" /></label><label>Service *<select name="service" defaultValue="" required><option value="" disabled>Select a service</option>{services.map(service => <option key={service}>{service}</option>)}</select></label><label>Preferred date *<input name="date" type="date" min={minDate} required /></label><label>Preferred time *<select name="time" defaultValue="" required><option value="" disabled>Select a time</option><option>2:00 PM – 3:00 PM</option><option>3:00 PM – 4:00 PM</option><option>8:00 PM – 9:00 PM</option><option>9:00 PM – 10:00 PM</option></select></label><label>Message <span>(optional)</span><textarea name="message" rows="3" placeholder="Anything you would like us to know?" /></label></div><button className="button button-dark form-submit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700" type="submit">Continue to WhatsApp <ArrowUpRight size={17} /></button><p className="form-privacy">Your details are used to prepare this message only. They are not saved on this website.</p>{notice && <p className="form-notice" role="status">{notice}</p>}</form></div></section>
}
