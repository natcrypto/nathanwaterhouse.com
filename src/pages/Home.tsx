import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Home() {
  const [expanded, setExpanded] = useState<string | null>(null)

  const toggleSection = (section: string) => {
    setExpanded(expanded === section ? null : section)
  }

  return (
    <>
      <main className="container">
        {/* Hero */}
        <header className="hero">
          <h1>
            Nathan<br />
            <span className="highlight">Waterhouse</span>
          </h1>
          <p className="intro">
            Design strategist helping organisations navigate complexity
            through human-centered approaches.
          </p>
        </header>

        {/* Accordion Sections */}
        <div className="accordion-sections">
          {/* Current Work */}
          <div className={`accordion-section ${expanded === 'work' ? 'expanded' : ''}`}>
            <button
              className="accordion-header"
              onClick={() => toggleSection('work')}
              aria-expanded={expanded === 'work'}
            >
              <div className="accordion-header-content">
                <span className="section-number">01</span>
                <h2>Current Work</h2>
              </div>
              <span className="accordion-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19" className="vertical" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </span>
            </button>
            <div className="accordion-content">
              <div className="accordion-inner">
                <a href="https://adaptiveedge.uk" target="_blank" rel="noopener" className="bento-card accent">
                  <h3>Adaptive Edge <span className="arrow">→</span></h3>
                  <p>
                    My consultancy helping organisations and leaders thrive in uncertainty
                    through systems thinking, design, and AI.
                  </p>
                </a>
              </div>
            </div>
          </div>

          {/* Newsletters */}
          <div className={`accordion-section ${expanded === 'newsletters' ? 'expanded' : ''}`}>
            <button
              className="accordion-header"
              onClick={() => toggleSection('newsletters')}
              aria-expanded={expanded === 'newsletters'}
            >
              <div className="accordion-header-content">
                <span className="section-number">02</span>
                <h2>Newsletters</h2>
              </div>
              <span className="accordion-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19" className="vertical" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </span>
            </button>
            <div className="accordion-content">
              <div className="accordion-inner">
                <div className="writing-grid">
                  <div className="writing-card">
                    <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                    </svg>
                    <h3>The Adaptive Edge</h3>
                    <p className="intro" style={{ fontSize: '0.95rem', color: '#888' }}>
                      Weekly insights on strategy, leadership, and organisational change.
                    </p>
                    <a
                      href="https://www.linkedin.com/newsletters/the-adaptive-edge-7274474196389310465/"
                      target="_blank"
                      rel="noopener"
                      className="subscribe-link"
                    >
                      Subscribe on LinkedIn →
                    </a>
                  </div>
                  <div className="writing-card">
                    <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46z"/>
                    </svg>
                    <h3>As Good As</h3>
                    <p className="intro" style={{ fontSize: '0.95rem', color: '#888' }}>
                      Personal essays on living well with Ankylosing Spondylitis.
                    </p>
                    <a
                      href="https://asgoodas.substack.com"
                      target="_blank"
                      rel="noopener"
                      className="subscribe-link"
                    >
                      Subscribe on Substack →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Background */}
          <div className={`accordion-section ${expanded === 'background' ? 'expanded' : ''}`}>
            <button
              className="accordion-header"
              onClick={() => toggleSection('background')}
              aria-expanded={expanded === 'background'}
            >
              <div className="accordion-header-content">
                <span className="section-number">03</span>
                <h2>Background</h2>
              </div>
              <span className="accordion-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19" className="vertical" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </span>
            </button>
            <div className="accordion-content">
              <div className="accordion-inner">
                <Link to="/background" className="bento-card dark">
                  <h3>Past work & talks <span className="arrow">→</span></h3>
                  <p>
                    Design portfolio, TEDx talk, speaking engagements, and writing from my time at IDEO and OpenIDEO (2010–2017).
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="container">
        <p>© {new Date().getFullYear()} Nathan Waterhouse</p>
      </footer>
    </>
  )
}
