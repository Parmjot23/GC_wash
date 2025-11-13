import './App.css'

const stats = [
  { label: 'Properties washed', value: '3,200+' },
  { label: 'Fleet trucks on route', value: '8' },
  { label: 'Same-day quotes', value: '100%' },
  { label: 'Communities served', value: '45' },
]

const heroHighlights = ['Soft-wash + hot water', 'Eco detergents & reclamation', 'Licensed • Insured • Guaranteed']

const services = [
  {
    title: 'House Washing',
    description: 'Low-pressure soaps and rinses that remove algae, mildew, and oxidation from siding and trim.',
    bullets: ['Two-step soft wash', 'Plant & landscaping protection', 'Rinse-to-dry inspections'],
  },
  {
    title: 'Driveway & Hardscape',
    description: 'Surface cleaning for concrete, pavers, and stone with heated water for a spotless finish.',
    bullets: ['Hot water up to 240°F', 'Oil / rust lift treatments', 'Commercial-grade sealants'],
  },
  {
    title: 'Roof Refresh',
    description: 'Gentle roof wash that keeps shingles, metal, and tile pristine without damaging materials.',
    bullets: ['Algae & black streak removal', 'Gutter brightening add-on', '5-year streak-free warranty'],
  },
  {
    title: 'Commercial & Fleet',
    description: 'Night and weekend scheduling for storefronts, loading bays, signage, and vehicle fleets.',
    bullets: ['Self-contained water supply', 'OSHA-compliant crews', 'Detailed before/after reporting'],
  },
]

const commitments = [
  { title: 'Certified technicians', detail: 'Background-checked crews trained on soft wash, reclaim, and safety.' },
  { title: 'Premium equipment', detail: 'Trailer rigs with hot water burners, surface cleaners, and deionized rinse.' },
  { title: 'Transparent pricing', detail: 'Every quote includes detergents, water, and protective sealing options.' },
]

const imageBriefs = [
  {
    label: 'Hero Background',
    resolution: '2000 x 1200',
    description: 'Wide shot of technician pressure washing luxury home entryway at sunset, water mist glowing, GC branded van.',
  },
  {
    label: 'Driveway Detail',
    resolution: '1600 x 1000',
    description: 'Close-up of surface cleaner restoring large concrete driveway, satisfying clean lines, reflections in water.',
  },
  {
    label: 'Fleet Wash Night Ops',
    resolution: '1400 x 900',
    description: 'Crew washing commercial truck fleet under LED work lights, crisp reflections, dramatic rain effect.',
  },
  {
    label: 'Before & After Split',
    resolution: '1500 x 900',
    description: 'Split screen of patio before vs after cleaning, vibrant landscaping, accurate shadows and textures.',
  },
]

const processSteps = [
  { title: 'Site assessment', text: 'Walk the property, map utilities, and plan PSI, heat, and detergent ratios.' },
  { title: 'Protect & pretreat', text: 'Cover outlets and plants, mist detergents, and loosen stains with dwell time.' },
  { title: 'Precision rinse', text: 'Apply calibrated pressure, reclaim water where needed, and finish with sealants.' },
]

const testimonials = [
  {
    name: 'Jamie S.',
    title: 'SouthPark Homeowner',
    quote:
      'GC Mobile Wash took our stucco and paver courtyard back to showroom condition in one visit. Professional, punctual, spotless cleanup.',
  },
  {
    name: 'Luca R.',
    title: 'Restaurant Group Ops',
    quote: 'Their night crew keeps our patios, loading docks, and branded vans immaculate without disrupting service hours.',
  },
]

const ImagePlaceholder = ({ label, resolution, description }) => (
  <div className="image-placeholder">
    <span className="image-placeholder__resolution">{resolution}</span>
    <h4>{label}</h4>
    <p>{description}</p>
  </div>
)

function App() {
  return (
    <div className="layout">
      <nav className="nav">
        <div className="logo">GC Mobile Pressure Wash</div>
        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#about">Why GC</a>
          <a href="#results">Results</a>
          <a href="#contact">Contact</a>
        </div>
        <button className="btn btn-outline">Free quote</button>
      </nav>

      <header className="hero" id="hero">
        <div className="hero-bg">
          <ImagePlaceholder {...imageBriefs[0]} />
        </div>
        <div className="hero-content">
          <p className="hero-eyebrow">Charlotte • Lake Norman • Fort Mill</p>
          <h1>
            Premium pressure washing
            <span> delivered wherever you need spotless curb appeal.</span>
          </h1>
          <p className="hero-subhead">
            GC Mobile Pressure Wash is a fully mobile crew pairing soft-wash science with commercial-grade heat to bring
            homes, storefronts, and fleets back to day-one clean.
          </p>
          <div className="hero-highlights">
            {heroHighlights.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <div className="hero-actions">
            <button className="btn btn-solid">Book on-site estimate</button>
            <button className="btn btn-ghost">See service menu</button>
          </div>
          <div className="hero-contact">
            <div>
              <p>Call or text</p>
              <strong>(980) 555-0144</strong>
            </div>
            <div>
              <p>Email</p>
              <strong>hello@gcmobilewash.com</strong>
            </div>
          </div>
        </div>
      </header>

      <section className="stats">
        {stats.map((stat) => (
          <article key={stat.label}>
            <strong>{stat.value}</strong>
            <p>{stat.label}</p>
          </article>
        ))}
      </section>

      <section className="services" id="services">
        <div className="section-heading">
          <p className="eyebrow">What we clean</p>
          <h2>Modern rigs for every surface on your property.</h2>
          <p>
            Rolling trailers let us tackle residential driveways, multi-story exteriors, and high-traffic commercial
            spaces in a single visit.
          </p>
        </div>
        <div className="cards-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>
                {service.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <button className="btn btn-inline">Request this service →</button>
            </article>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-content">
          <p className="eyebrow">Why GC Mobile Wash</p>
          <h2>Same polish as the reference site, with concierge-level service.</h2>
          <p>
            Inspired by industry leaders like GPM Power Wash, we bring a refined experience to Carolina properties. From
            uniforms to spotless vans, every detail is dialed in to reflect the premium work we deliver.
          </p>
          <div className="commitments">
            {commitments.map((item) => (
              <div key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="about-placeholder">
          <ImagePlaceholder {...imageBriefs[1]} />
        </div>
      </section>

      <section className="results" id="results">
        <div className="section-heading">
          <p className="eyebrow">Results</p>
          <h2>Before-and-after energy that mirrors GPM’s dramatic reveals.</h2>
          <p>Use these briefs to generate imagery that slots straight into the layout.</p>
        </div>
        <div className="placeholder-grid">
          {imageBriefs.slice(2).map((brief) => (
            <ImagePlaceholder key={brief.label} {...brief} />
          ))}
        </div>
      </section>

      <section className="process" id="process">
        <div className="section-heading">
          <p className="eyebrow">Our process</p>
          <h2>Streamlined, documented, and consistent every time.</h2>
        </div>
        <div className="timeline">
          {processSteps.map((step, index) => (
            <article className="timeline-step" key={step.title}>
              <span className="timeline-index">0{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="testimonials">
        {testimonials.map((testimonial) => (
          <article className="testimonial-card" key={testimonial.name}>
            <p className="quote">“{testimonial.quote}”</p>
            <div className="client">
              <div>
                <strong>{testimonial.name}</strong>
                <p>{testimonial.title}</p>
              </div>
              <span>★★★★★</span>
            </div>
          </article>
        ))}
      </section>

      <section className="cta" id="contact">
        <div className="cta-copy">
          <p className="eyebrow">Ready when you are</p>
          <h2>Tell us what needs a shine-up and we will dispatch a crew.</h2>
          <p>Share a few project details and we will send over a detailed quote plus scheduling options.</p>
          <div className="cta-info">
            <div>
              <small>Phone</small>
              <strong>(980) 555-0144</strong>
            </div>
            <div>
              <small>Email</small>
              <strong>hello@gcmobilewash.com</strong>
            </div>
            <div>
              <small>Service window</small>
              <strong>Mon–Sat • 7a–9p</strong>
            </div>
          </div>
        </div>
        <form className="cta-form">
          <label>
            Full name
            <input type="text" placeholder="Jordan Parker" />
          </label>
          <label>
            Phone number
            <input type="tel" placeholder="(XXX) XXX-XXXX" />
          </label>
          <label>
            Property type
            <select defaultValue="">
              <option value="" disabled>
                Select one
              </option>
              <option>Residential home</option>
              <option>Multi-family</option>
              <option>Commercial property</option>
              <option>Fleet / industrial</option>
            </select>
          </label>
          <label>
            Project details
            <textarea rows="3" placeholder="Driveway + patio need deep clean..." />
          </label>
          <button type="button" className="btn btn-solid">
            Send request
          </button>
        </form>
      </section>

      <footer>
        <p>© {new Date().getFullYear()} GC Mobile Pressure Wash • Crafted with Vite + React.</p>
      </footer>
    </div>
  )
}

export default App
