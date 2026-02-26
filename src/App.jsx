import { useState } from 'react'
import './App.css'

export default function App() {
  const [openFaq, setOpenFaq] = useState(null)

  const handleCta = () => {
    document.getElementById('calendly')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="funnel">
      {/* Hero + CTA Above the fold */}
      <header className="hero">
        <div className="hero-inner">
          <h1 className="hero-title">
            Turn More Visitors Into Customers
          </h1>
          <p className="hero-subtitle">
            A clear path from first click to closed deal. Trusted by teams who care about results.
          </p>
          <div className="cta-above-fold">
            <button className="btn btn-primary" onClick={handleCta}>
              Book a Free Strategy Call
            </button>
          </div>
          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80"
              alt="Team collaboration"
            />
          </div>
        </div>
      </header>

      {/* Problem Section */}
      <section className="section section-alt" aria-labelledby="problem-heading">
        <div className="container">
          <h2 id="problem-heading" className="section-title">Sound Familiar?</h2>
          <p className="section-lead">These pain points hold teams back every day.</p>
          <div className="problem-grid">
            <article className="problem-card">
              <span className="problem-icon" aria-hidden>1</span>
              <h3>Leads Go Cold</h3>
              <p>Visitors land on your site but leave without taking action. You never get a chance to help them.</p>
            </article>
            <article className="problem-card">
              <span className="problem-icon" aria-hidden>2</span>
              <h3>No Clear Path to Yes</h3>
              <p>Your offer is buried or unclear. Prospects don’t know the next step, so they bounce.</p>
            </article>
            <article className="problem-card">
              <span className="problem-icon" aria-hidden>3</span>
              <h3>Trust Takes Too Long</h3>
              <p>By the time you build credibility, they’ve already moved on to a competitor.</p>
            </article>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="section" aria-labelledby="solution-heading">
        <div className="container">
          <h2 id="solution-heading" className="section-title">How We Solve It</h2>
          <p className="section-lead">A proven funnel that builds trust and guides people to book.</p>
          <div className="solution-content">
            <div className="solution-visual">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80"
                alt="Strategy and planning"
              />
            </div>
            <ul className="solution-list">
              <li><strong>One clear CTA</strong> — Book a call. No confusion, no dead ends.</li>
              <li><strong>Trust-first copy</strong> — We address objections and show proof before asking for the click.</li>
              <li><strong>Calendly integration</strong> — Instant booking so hot leads don’t cool off.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Mid-Page CTA */}
      <section className="section cta-mid" aria-labelledby="cta-mid-heading">
        <div className="container">
          <h2 id="cta-mid-heading" className="section-title section-title-light">Ready to Fix This?</h2>
          <p className="section-lead section-lead-light">Join teams who’ve turned their funnel into a conversion machine.</p>
          <button className="btn btn-primary btn-large" onClick={handleCta}>
            Book Your Free Strategy Call
          </button>
        </div>
      </section>

      {/* Social Proof */}
      <section className="section section-alt" aria-labelledby="proof-heading">
        <div className="container">
          <h2 id="proof-heading" className="section-title">What Others Say</h2>
          <p className="section-lead">Real results from real teams.</p>
          <div className="testimonials">
            <blockquote className="testimonial">
              <p>“We went from scattered leads to a full pipeline. The clarity of the funnel made all the difference.”</p>
              <footer>
                <cite>— Sarah M., Head of Growth</cite>
              </footer>
            </blockquote>
            <blockquote className="testimonial">
              <p>“Booking volume doubled after we implemented this structure. Trust-building copy was the key.”</p>
              <footer>
                <cite>— James K., Founder</cite>
              </footer>
            </blockquote>
            <blockquote className="testimonial">
              <p>“Finally, a page that converts. Our sales team loves the quality of leads from the funnel.”</p>
              <footer>
                <cite>— Lisa T., Sales Director</cite>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section cta-final" aria-labelledby="cta-final-heading">
        <div className="container">
          <h2 id="cta-final-heading" className="section-title section-title-light">Take the Next Step</h2>
          <p className="section-lead section-lead-light">One call could change how you convert. No commitment, just clarity.</p>
          <button className="btn btn-primary btn-large" onClick={handleCta}>
            Book Your Free Strategy Call
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" aria-labelledby="faq-heading">
        <div className="container container-narrow">
          <h2 id="faq-heading" className="section-title">Common Questions</h2>
          <div className="faq-list">
            {[
              {
                id: 1,
                q: 'Is the strategy call really free?',
                a: 'Yes. The call is a no-obligation conversation to map out your funnel and see if we’re a fit. No credit card required.'
              },
              {
                id: 2,
                q: 'How long does the call take?',
                a: 'Usually 20–30 minutes. We’ll focus on your goals, current funnel, and one clear next step.'
              },
              {
                id: 3,
                q: 'What if I’m not ready to buy?',
                a: 'That’s fine. The call is about clarity, not pressure. You’ll leave with a better understanding of your options.'
              },
              {
                id: 4,
                q: 'Do you work with my industry?',
                a: 'We work with B2B and service-based businesses. If you’re not sure, book a call and we’ll tell you straight.'
              }
            ].map((faq) => (
              <div
                key={faq.id}
                className={`faq-item ${openFaq === faq.id ? 'faq-item-open' : ''}`}
              >
                <button
                  className="faq-question"
                  onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                  aria-expanded={openFaq === faq.id}
                  aria-controls={`faq-answer-${faq.id}`}
                  id={`faq-question-${faq.id}`}
                >
                  {faq.q}
                  <span className="faq-icon" aria-hidden>+</span>
                </button>
                <div
                  id={`faq-answer-${faq.id}`}
                  className="faq-answer"
                  role="region"
                  aria-labelledby={`faq-question-${faq.id}`}
                >
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calendly Section */}
      <section id="calendly" className="section section-alt calendly-section" aria-labelledby="calendly-heading">
        <div className="container">
          <h2 id="calendly-heading" className="section-title">Book Your Call</h2>
          <p className="section-lead">Pick a time that works. We’ll send a confirmation and a short prep form.</p>
          <div className="calendly-embed">
            <iframe
              title="Schedule a meeting with Calendly"
              src="https://calendly.com?hide_landing_page_details=1&hide_gdpr_banner=1"
              width="100%"
              height="700"
              frameBorder="0"
            />
            <p className="calendly-note">
              Replace the <code>src</code> above with your Calendly scheduling link (e.g. <code>https://calendly.com/your-link</code>).
            </p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Your Company. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
