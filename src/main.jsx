import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, useLocation, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ChevronRight, Feather, Heart, Instagram, Leaf, Mail, MapPin, Menu, MessageCircle, Phone, Sparkles, Sun, X } from 'lucide-react'
import heroImage from './assets/hero.webp'
import aboutImage from './assets/about.webp'
import healingImage from './assets/pranic-healing.webp'
import logo from './assets/logo.png'
import headerLogo from './assets/header-logo.jpg'
import { categories } from './concerns'
import { saveEnquiry } from './enquiries'
import './styles.css'

const phone = '919038725075'
const whatsappNumber = '918509406302'
const whatsapp = `https://wa.me/${whatsappNumber}`
const disclaimer = 'Pranic Healing is a complementary wellness practice and is not a substitute for professional medical treatment.'

const services = [
  { title: 'Individual Pranic Healing Sessions', text: 'A personalised one-on-one session focused on cleansing and energising your aura to restore balance and vitality.' },
  { title: 'Emotional Wellness & Stress Relief', text: 'Targeted sessions to support emotional wellness and stress relief — helping you find a sense of calm and clarity.' },
  { title: 'Distance Healing Sessions', text: 'Experience Pranic Healing from the comfort of your own home. Energy knows no boundaries.' },
  { title: 'Personal Energy Wellness Consultations', text: 'A holistic consultation to understand your energetic health and create a personalised wellness plan for your journey.' },
]

const gifts = [
  { icon: Feather, title: 'Deep Relaxation', text: 'Encourages deep relaxation and a profound sense of inner calm.' },
  { icon: Sun, title: 'Emotional Balance', text: 'Supports emotional balance and mental clarity for everyday living.' },
  { icon: Sparkles, title: 'Energetic Harmony', text: 'Promotes a sense of energetic harmony throughout your whole being.' },
  { icon: Leaf, title: 'Stress Relief', text: 'Helps manage everyday stress and restore a sense of ease.' },
  { icon: Heart, title: 'Personal Growth', text: 'Supports personal growth and overall well-being on every level.' },
]

const testimonials = [
  { quote: 'After just two sessions, I noticed a remarkable shift in my energy levels and emotional state. I felt lighter, calmer, and more centred than I had in years. Truly a beautiful experience.', name: 'Priya', city: 'Mumbai' },
  { quote: 'I was sceptical at first, but the distance healing session left me feeling deeply relaxed and at peace. The stress I had been carrying for months seemed to simply dissolve. I am so grateful.', name: 'Arjun', city: 'Bangalore' },
  { quote: 'Heal with Prana has been a sanctuary for me during a very difficult time. The sessions are gentle, nurturing, and profoundly effective. I always leave feeling renewed and hopeful.', name: 'Meera', city: 'Delhi' },
  { quote: 'The emotional wellness session helped me process feelings I had been holding onto for a long time. I feel a new sense of clarity and lightness. Highly recommend to anyone on a healing journey.', name: 'Kavya', city: 'Pune' },
]

function Logo({ footer = false }) {
  return <Link className={footer ? 'footer-logo' : 'brand'} to="/" aria-label="Heal with Prana home">{footer ? <img src={logo} alt="Heal with Prana" /> : <><img src={headerLogo} alt="" /><span>Heal With Prana</span></>}</Link>
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView())
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  const links = [['Home', '/'], ['About', '/#about'], ['Pranic Healing', '/#pranic-healing'], ['Health Concerns', '/health-concerns'], ['Services', '/#services'], ['Contact', '/#contact']]
  return <header className="header"><div className="header-inner"><Logo /><nav className={open ? 'nav nav-open' : 'nav'} aria-label="Main navigation">{links.map(([label, to]) => <Link key={label} to={to} onClick={() => setOpen(false)}>{label}</Link>)}<Link className="button mobile-book" to="/book-session">Book a Session</Link></nav><Link className="button header-book" to="/book-session">Book a Session</Link><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X /> : <Menu />}</button></div></header>
}

function SectionHeading({ eyebrow, title, text, centered = false }) {
  return <div className={centered ? 'section-heading centered' : 'section-heading'}>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2>{text && <p>{text}</p>}</div>
}

function Home() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const elements = document.querySelectorAll('.about .split > *, .healing .split > *, .gifts .section-heading, .gift, .services .section-heading, .service-card, .journey .section-heading, .step, .testimonials .section-heading, .testimonial, .closing > *, .contact .section-heading, .contact-grid > *')
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.1 })
    elements.forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${(index % 3) * 100}ms`)
      element.classList.add('reveal-pending')
      observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])
  return <>
    <section className="hero" style={{ backgroundImage: `linear-gradient(135deg, rgba(201, 167, 74, .55) 0%, rgba(196, 181, 217, .35) 60%, rgba(201, 167, 74, .45) 100%), url(${heroImage})` }}>
      <div className="hero-content"><span className="hero-kicker">PRANIC HEALING &amp; HOLISTIC WELLNESS</span><h1>Reconnect with Your Inner<br className="desktop-break" /> Energy. Rediscover Your Well-being.</h1><p>Experience the transformative power of Pranic Healing. Clear energetic blockages, restore balance, and support your journey towards physical, emotional, and mental well-being.</p><div className="hero-actions"><Link className="button button-large" to="/book-session">Book a Healing Session</Link><a className="button button-outline button-large" href="#pranic-healing">Discover Pranic Healing</a></div></div>
    </section>

    <section className="section about" id="about"><div className="container split"><div><SectionHeading eyebrow="ABOUT HEAL WITH PRANA" title="Healing Begins with Energy." /><p>Heal with Prana is a dedicated space for holistic wellness, rooted in the ancient science of Pranic Healing. We believe that true well-being begins at the energetic level — when your energy body is balanced and vibrant, your physical, emotional, and mental health naturally flourishes.</p><p>Our practice works gently with the body’s energy field to support deep relaxation, emotional balance, and a renewed sense of inner harmony. Whether you are navigating stress, seeking clarity, or simply longing for stillness, we are here to walk alongside you.</p><Link className="button" to="/book-session">Begin Your Journey</Link></div><img className="section-image" src={aboutImage} alt="Pink lotus on a pond" /></div></section>

    <section className="section healing" id="pranic-healing"><span id="healing" className="anchor-alias" /><div className="container split"><img className="section-image" src={healingImage} alt="Illustration of the body's energy field" /><div><SectionHeading eyebrow="WHAT IS PRANIC HEALING?" title="Ancient Wisdom. Gentle Transformation." /><p>Pranic Healing is a no-touch complementary wellness practice based on the idea that the body has an energy field — known as the aura. The word ‘prana’ means life energy, the vital force that keeps the body alive and healthy.</p><p>Through cleansing and energising the aura using this universal life force, Pranic Healing aims to support relaxation and a sense of balance — all without any physical contact.</p><p className="healing-disclaimer">{disclaimer}</p></div></div></section>

    <section className="section gifts"><div className="container"><SectionHeading centered title="The Gifts of Pranic Healing" text="Each session is a step towards greater harmony, clarity, and inner peace." /><div className="gifts-grid">{gifts.map(({ icon: Icon, title, text }) => <article className="gift" key={title}><span className="gift-icon"><Icon size={20} /></span><h3>{title}</h3><p>{text}</p></article>)}</div><p className="disclaimer">{disclaimer}</p></div></section>

    <section className="section services" id="services"><div className="container"><SectionHeading centered eyebrow="OUR HEALING SERVICES" title="Personalised Sessions for Your Unique Journey" /><div className="services-grid">{services.map(service => <article className="service-card" key={service.title}><span className="gold-line" /><h3>{service.title}</h3><p>{service.text}</p><Link className="button button-small" to={`/book-session?service=${encodeURIComponent(service.title)}`}>Book a Session</Link></article>)}</div></div></section>

    <section className="section journey"><div className="container"><SectionHeading centered eyebrow="HOW IT WORKS" title="Your Healing Journey in Three Simple Steps" /><div className="steps">{[{ title: 'Connect', text: 'Book your session and share your wellness goals. We listen with care and intention.' }, { title: 'Heal', text: 'Experience a personalised Pranic Healing session, tailored to your unique energetic needs.' }, { title: 'Restore', text: 'Continue your wellness journey with mindful self-care practices and ongoing support.' }].map((step, i) => <div className="step" key={step.title}><span>0{i + 1}</span><h3>{step.title}</h3><p>{step.text}</p></div>)}</div></div></section>

    <section className="section testimonials" id="testimonials"><div className="container"><SectionHeading centered eyebrow="CLIENT EXPERIENCES" title="Stories of Healing & Transformation" /><div className="testimonials-grid">{testimonials.map(item => <article className="testimonial" key={item.name}><span className="quote-mark">“</span><p>{item.quote}</p><div className="reviewer"><span>{item.name[0]}</span><div><strong>{item.name}</strong><small>{item.city}</small></div></div></article>)}</div><p className="disclaimer">Testimonials reflect personal experiences and individual results may vary.</p></div></section>

    <section className="closing"><h2>Your Journey Towards Inner<br /> Balance Begins Here.</h2><p>Take a moment for yourself. Reconnect with your energy and<br className="desktop-break" /> embrace a more balanced way of living.</p><Link className="button button-large" to="/book-session">Book Your Healing Session Today</Link></section>
    <Contact />
  </>
}

function Contact() {
  return <section className="section contact" id="contact"><div className="container"><SectionHeading centered eyebrow="GET IN TOUCH" title="We Would Love to Hear from You" text="Reach out to book a session, ask a question, or simply learn more about how Pranic Healing can support your well-being." /><div className="contact-grid"><a href={whatsapp} target="_blank" rel="noreferrer"><span className="contact-icon whatsapp"><MessageCircle size={18} /></span><span><strong>Chat on WhatsApp</strong><small>Quick booking &amp; enquiries</small></span></a><a href={`tel:+${phone}`}><span className="contact-icon gold"><Phone size={18} /></span><span><strong>+91 90387 25075</strong><small>Call us directly</small></span></a><a href="mailto:hello@healwithprana.com"><span className="contact-icon lavender"><Mail size={18} /></span><span><strong>hello@healwithprana.com</strong><small>Email us anytime</small></span></a><a href="https://instagram.com/healwithprana" target="_blank" rel="noreferrer"><span className="contact-icon instagram"><Instagram size={18} /></span><span><strong>@healwithprana</strong><small>Follow on Instagram</small></span></a><div className="location-note"><MapPin size={17} /> Online and in-person sessions available. We welcome you wherever you are.</div></div></div></section>
}

function Concerns() {
  const [params, setParams] = useSearchParams()
  const categoryId = params.get('category')
  const selected = categories.find(category => category.id === categoryId)
  function showCategory(id) {
    setParams(id ? { category: id } : {})
    window.scrollTo(0, 0)
  }
  return <><section className="page-intro"><div className="container">{selected ? <><button className="back-link" onClick={() => showCategory(null)}><ArrowLeft size={16} /> Back to All Categories</button><span className="eyebrow">HEALING SUPPORT</span><h1>{selected.name}</h1><p>Explore complementary wellness support alongside your usual care.</p></> : <><span className="eyebrow">WELLNESS DIRECTORY</span><h1>Explore Your Health Concerns</h1><p>Discover the different areas of health and wellness we work with. Select an area to explore specific concerns and the support available.</p></>}</div></section><section className="section concern-section"><div className="container">{selected ? <><div className="concerns-grid detail-grid">{selected.concerns.map(concern => <article className="concern-card" key={concern}><span className="eyebrow">{selected.name}</span><h3>{concern}</h3><p>Speak with a qualified healthcare professional about this concern. Pranic Healing is complementary and does not replace medical care.</p><div className="support-note"><strong>Healing Support</strong><span>Sessions are intended for general relaxation and well-being, alongside appropriate professional care.</span></div>{concern === 'Suicidal Tendencies' ? <p>If you or someone else is in immediate danger, contact local emergency services or a crisis helpline now.</p> : <Link className="button button-small" to={`/book-session?concern=${encodeURIComponent(concern)}&category=${encodeURIComponent(selected.name)}`}>Book a Session</Link>}</article>)}</div><button className="back-link" onClick={() => showCategory(null)}><ArrowLeft size={16} /> Back to All Categories</button></> : categoryId ? <><p className="directory-note">This category could not be found.</p><button className="back-link" onClick={() => showCategory(null)}><ArrowLeft size={16} /> Back to All Categories</button></> : <div className="concerns-grid">{categories.map((category, i) => <button className={`concern-card category category-${i % 5}`} key={category.id} onClick={() => showCategory(category.id)}><span className="gift-icon"><Heart size={20} /></span><h3>{category.name}</h3><span>{category.concerns.length} concerns <ChevronRight size={16} /></span></button>)}</div>}<p className="disclaimer">{disclaimer} For urgent health concerns, contact a qualified healthcare professional or local emergency services.</p></div></section></>
}

function Booking() {
  const [params] = useSearchParams()
  const [name, setName] = useState('')
  const [contactPhone, setContactPhone] = useState('')
  const [email, setEmail] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [service, setService] = useState(params.get('service') || '')
  const [concern, setConcern] = useState(params.get('concern') || '')
  const [notes, setNotes] = useState('')
  const [privacyAgreed, setPrivacyAgreed] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  async function submit(event) {
    event.preventDefault()
    if (saving) return
    setSaving(true)
    setError('')
    const message = [`Hello, my name is ${name.trim()}. I’d like to enquire about a healing session.`, `Phone: ${contactPhone.trim()}`, `Email: ${email.trim()}`, service && `Session: ${service}`, params.get('category') && `Category: ${params.get('category')}`, concern.trim() && `Area of interest: ${concern.trim()}`, date && `Preferred date: ${date}`, time && `Preferred time: ${time}`, notes.trim() && `Additional notes: ${notes.trim()}`].filter(Boolean).join('\n')
    try {
      await saveEnquiry({
        name: name.trim(), phone: contactPhone.trim(), email: email.trim(),
        service: service || null, category: params.get('category') || null,
        concern: concern.trim() || null, preferred_date: date || null,
        preferred_time: time || null, notes: notes.trim() || null,
        privacy_agreed: privacyAgreed,
      }, { url: import.meta.env.VITE_SUPABASE_URL, key: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY })
    } catch (saveError) {
      console.error('Unable to save booking enquiry:', saveError)
      setError('We could not confirm that your enquiry was saved. Please try again or contact us on WhatsApp. Retrying may create a duplicate enquiry.')
      setSaving(false)
      return
    }
    window.location.assign(`${whatsapp}?text=${encodeURIComponent(message)}`)
  }
  return <><section className="page-intro"><div className="container"><Link className="back-link" to="/health-concerns"><ArrowLeft size={16} /> Back to Health Concerns</Link><span className="eyebrow">PERSONALISED HEALING</span><h1>Book a Healing Session</h1>{concern && <p>Booking for: <strong>{concern}</strong></p>}<p>Share your details below and continue to WhatsApp to send your enquiry.</p></div></section><section className="booking-section"><div className="booking-card">{concern && <div className="booking-summary"><strong>Booking for</strong><span>{concern}</span><small>{params.get('category')}</small></div>}<form onSubmit={submit}><label htmlFor="name">Your Name *</label><input id="name" value={name} onChange={event => setName(event.target.value)} placeholder="Enter your full name" required maxLength={100} /><label htmlFor="phone">Phone Number *</label><input id="phone" type="tel" value={contactPhone} onChange={event => setContactPhone(event.target.value)} placeholder="+91 99999 99999" required maxLength={30} /><label htmlFor="email">Email Address *</label><input id="email" type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="you@example.com" required maxLength={254} /><label htmlFor="service">Session of interest</label><select id="service" value={service} onChange={event => setService(event.target.value)}><option value="">I'd like some guidance</option>{services.map(item => <option key={item.title}>{item.title}</option>)}</select><label htmlFor="concern">What would you like support with?</label><input id="concern" value={concern} onChange={event => setConcern(event.target.value)} maxLength={1000} /><div className="form-row"><div><label htmlFor="date">Preferred Date</label><input id="date" type="date" value={date} onChange={event => setDate(event.target.value)} /></div><div><label htmlFor="time">Preferred Time</label><select id="time" value={time} onChange={event => setTime(event.target.value)}><option value="">Select a time</option><option>Morning (9 AM – 12 PM)</option><option>Afternoon (12 PM – 4 PM)</option><option>Evening (4 PM – 7 PM)</option></select></div></div><label htmlFor="notes">Additional Notes (optional)</label><textarea id="notes" value={notes} onChange={event => setNotes(event.target.value)} placeholder="Share anything you would like us to know before your session..." rows="3" maxLength={1000} /><p className="form-note">{disclaimer}</p><p className="form-note">We save your contact and booking details, including any concerns and notes you provide, in Supabase to respond to your enquiry. These details may include health information. Enquiries are kept for approximately one year. To request deletion or ask about privacy, <a href={whatsapp} target="_blank" rel="noreferrer">contact us on WhatsApp</a>. When you continue, the details are also included in your WhatsApp message.</p><label className="privacy-consent"><input type="checkbox" checked={privacyAgreed} onChange={event => setPrivacyAgreed(event.target.checked)} required /> <span>I agree to the storage and use of my enquiry as described above. *</span></label>{error && <p className="form-error" role="alert">{error} <a href={whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp</a></p>}<button className="button booking-submit" type="submit" disabled={saving}>{saving ? 'Saving enquiry…' : 'Continue to WhatsApp'}</button><p className="form-note">Your enquiry is saved before WhatsApp opens. You must still send the message; your appointment is not confirmed until we connect with you. Please avoid sharing sensitive medical information.</p></form></div></section></>
}

function Footer() {
  return <footer className="footer"><div className="container"><div className="footer-grid"><div><Logo footer /><p>A sacred space for healing, balance, and inner transformation through the ancient wisdom of Pranic Healing.</p><div className="socials"><a href="https://instagram.com/healwithprana" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={16} /></a><a href="mailto:hello@healwithprana.com" aria-label="Email"><Mail size={16} /></a></div></div><div><h3>QUICK LINKS</h3><Link to="/">Home</Link><Link to="/#about">About Us</Link><Link to="/#pranic-healing">Pranic Healing</Link><Link to="/#services">Our Services</Link><Link to="/#testimonials">Testimonials</Link><Link to="/#contact">Contact</Link></div><div><h3>CONNECT WITH US</h3><a href={`tel:+${phone}`}><Phone size={14} /> +91 9038725075</a><a href="mailto:hello@healwithprana.com"><Mail size={14} /> hello@healwithprana.com</a><a className="whatsapp-button" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={15} /> Chat on WhatsApp</a><small>Online &amp; in-person sessions available</small></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Heal with Prana. All rights reserved.</span><span>{disclaimer}</span></div></div></footer>
}

function App() {
  const { pathname } = useLocation()
  return <><ScrollToTop /><Header /><main>{pathname === '/health-concerns' ? <Concerns /> : pathname === '/book-session' ? <Booking /> : <Home />}</main><Footer /></>
}

createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>)
