import { useEffect } from 'react'
import content from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label={content.brand.homeLabel}>
        <span className="brand-mark" aria-hidden="true">
          {content.brand.mark}
        </span>
        <span>{content.brand.name}</span>
      </a>
      <nav className="main-nav" aria-label={content.navigation.label}>
        {content.navigation.links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <a className="header-cta" href={content.navigation.cta.href}>
        {content.navigation.cta.label}
        <ArrowIcon diagonal />
      </a>
    </header>
  )
}

function DinnerIllustration() {
  return (
    <div className="hero-art" role="img" aria-label={content.hero.visualAlt}>
      <div className="art-sun" />
      <div className="art-caption art-caption-top">
        <span className="caption-dot" />
        {content.hero.visualNote}
      </div>
      <div className="dinner-table">
        <div className="plate">
          <div className="rice-bowl">
            <div className="rice" />
            <div className="rice-shadow" />
            <span className="seaweed" />
          </div>
          <div className="main-dish">
            <span className="main-sauce" />
            <span className="main-garnish" />
            <span className="main-herb" />
          </div>
          <div className="side-dish side-dish-one">
            <span />
            <span />
            <span />
          </div>
          <div className="side-dish side-dish-two">
            <span />
            <span />
          </div>
        </div>
        <div className="chopsticks" />
        <div className="napkin" />
      </div>
      <div className="art-caption art-caption-bottom">
        <span className="caption-sparkle" aria-hidden="true">✳</span>
        {content.hero.visualFooter}
      </div>
    </div>
  )
}

function HeroSection() {
  return (
    <section className="hero-section section-wrap" id="home">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="eyebrow-line" />
          {content.hero.eyebrow}
        </p>
        <h1>
          {content.hero.title.map((line, index) => (
            <span key={line} className={index === 1 ? 'highlight-line' : ''}>
              {line}
            </span>
          ))}
        </h1>
        <p className="hero-description">{content.hero.description}</p>
        <div className="hero-actions">
          <a className="button button-primary" href={content.hero.cta.href}>
            {content.hero.cta.label}
            <ArrowIcon />
          </a>
          <span className="hero-footnote">{content.hero.footnote}</span>
        </div>
        <div className="hero-proof">
          <div className="proof-avatars" aria-hidden="true">
            {content.hero.proofMarks.map((mark) => (
              <span key={mark}>{mark}</span>
            ))}
          </div>
          <p>{content.hero.proof}</p>
        </div>
      </div>
      <DinnerIllustration />
      <span className="hero-index" aria-hidden="true">
        {content.hero.index}
      </span>
    </section>
  )
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' is-centered' : ''}`}>
      <p className="eyebrow">
        <span className="eyebrow-line" />
        {eyebrow}
      </p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function EmpathySection() {
  return (
    <section className="empathy-section section-pad" id="empathy">
      <div className="section-wrap">
        <SectionHeading
          eyebrow={content.empathy.eyebrow}
          title={content.empathy.title}
          description={content.empathy.description}
        />
        <div className="concern-grid">
          {content.empathy.cards.map((card, index) => (
            <article className="concern-card" key={card.title}>
              <span className="card-number">0{index + 1}</span>
              <div className={`concern-illustration concern-${index + 1}`} aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
        <p className="empathy-note">
          <span aria-hidden="true">↘</span>
          {content.empathy.note}
        </p>
      </div>
    </section>
  )
}

function SolutionSection() {
  return (
    <section className="solution-section section-pad" id="solution">
      <div className="section-wrap">
        <div className="solution-intro">
          <SectionHeading
            eyebrow={content.solution.eyebrow}
            title={content.solution.title}
            description={content.solution.description}
          />
          <span className="solution-stamp" aria-hidden="true">
            <span>{content.solution.stampTop}</span>
            <strong>{content.solution.stampMain}</strong>
            <span>{content.solution.stampBottom}</span>
          </span>
        </div>
        <div className="value-grid">
          {content.solution.cards.map((card, index) => (
            <article className="value-card" key={card.title}>
              <span className="value-number">0{index + 1}</span>
              <div className={`value-icon value-icon-${index + 1}`} aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <span className="value-arrow" aria-hidden="true">
                <ArrowIcon diagonal />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowItWorksSection() {
  return (
    <section className="steps-section section-pad" id="how-it-works">
      <div className="section-wrap">
        <SectionHeading
          eyebrow={content.steps.eyebrow}
          title={content.steps.title}
          description={content.steps.description}
          centered
        />
        <div className="steps-grid">
          {content.steps.items.map((step, index) => (
            <article className="step-card" key={step.title}>
              <div className="step-topline">
                <span>{content.steps.stepLabel} 0{index + 1}</span>
                {index < content.steps.items.length - 1 && (
                  <span className="step-connector" aria-hidden="true">⟶</span>
                )}
              </div>
              <div className={`step-art step-art-${index + 1}`} aria-hidden="true">
                <span className="step-art-main" />
                <span className="step-art-detail" />
                <span className="step-art-accent" />
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function FaqSection() {
  return (
    <section className="faq-section section-pad" id="faq">
      <div className="section-wrap faq-layout">
        <SectionHeading
          eyebrow={content.faq.eyebrow}
          title={content.faq.title}
          description={content.faq.description}
        />
        <div className="faq-list">
          {content.faq.items.map((item, index) => (
            <details className="faq-item" key={item.question}>
              <summary>
                <span className="faq-number">0{index + 1}</span>
                <span>{item.question}</span>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalSection() {
  return (
    <section className="final-section" id="updates">
      <div className="final-decoration final-decoration-left" aria-hidden="true">✳</div>
      <div className="final-content">
        <p className="eyebrow">{content.final.eyebrow}</p>
        <h2>{content.final.title}</h2>
        <p>{content.final.description}</p>
        <a className="button button-light" href={content.final.cta.href}>
          {content.final.cta.label}
          <ArrowIcon />
        </a>
      </div>
      <div className="final-decoration final-decoration-right" aria-hidden="true">✳</div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="brand footer-brand" href="#home">
        <span className="brand-mark" aria-hidden="true">{content.brand.mark}</span>
        <span>{content.brand.name}</span>
      </a>
      <p>{content.footer.note}</p>
      <a href="#home" className="back-to-top">
        {content.footer.backToTop}
        <ArrowIcon diagonal />
      </a>
    </footer>
  )
}

function App() {
  useEffect(() => {
    document.title = content.metadata.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', content.metadata.description)
  }, [])

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <EmpathySection />
        <SolutionSection />
        <HowItWorksSection />
        <FaqSection />
        <Waitlist />
        <FinalSection />
      </main>
      <Footer />
    </>
  )
}

export default App
