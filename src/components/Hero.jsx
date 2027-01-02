import './Hero.css'
import moon from '../assets/hero/moon-group.svg'
import mountainsBack from '../assets/hero/mountains-back.svg'
import mountainsFront from '../assets/hero/mountains-front.svg'
import hillBack from '../assets/hero/hill-back.svg'
import hillFront from '../assets/hero/hill-front.svg'
import penguin from '../assets/hero/penguin.png'
import slope from '../assets/about/slope-snow.svg'

function Hero() {
    return (
        <section className="hero">
            <img src={moon} alt="" className="hero-moon" />
            <img src={mountainsBack} alt="" className="hero-mountains-back" />
            <img src={mountainsFront} alt="" className="hero-mountains-front" />
            <img src={hillBack} alt="" className="hero-hill-back" />
            <img src={hillFront} alt="" className="hero-hill-front" />
            <img src={penguin} alt="" className="hero-penguin" />
            <img src={slope} alt="" className="hero-slope" />

            <div className="hero-text">
                <p className="hero-date">MARCH 2027</p>
                <h1 className="hero-title">EngHacks</h1>
                <p className="hero-subtitle">Sign up now!</p>

                <div className="hero-buttons">
                    <a href="#apply" className="btn btn-primary">Apply now</a>
                    <a href="#about" className="btn btn-outline">Learn more</a>
                </div>
            </div>

            <a href="#about" className="scroll-cue">
                <span>SCROLL</span>
                <span className="scroll-chevron"></span>
            </a>
        </section>
    )
}

export default Hero
