import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <p className="hero-date">MARCH 2027</p>
        <h1 className="hero-title">EngHacks</h1>
        <p className="hero-subtitle">Sign up now!</p>

        <div className="hero-buttons">
          <a href="#apply" className="btn btn-primary">Apply now</a>
          <a href="#about" className="btn btn-outline">Learn more</a>
        </div>
      </div>

      <a href="#about" className="scroll-cue">SCROLL ↓</a>
    </section>
  )
}

export default Hero
