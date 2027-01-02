import './About.css'
import penguinSlide from '../assets/about/penguin-slide.png'
import penguinLanded from '../assets/about/penguin-landed.png'
import tree from '../assets/about/tree.svg'
import treeDark from '../assets/about/tree-dark.svg'
import slope from '../assets/about/slope-snow.svg'

const chips = ['2 DAYS', '4 STREAMS', 'IN PERSON']
const trees = [1, 2, 6, 7, 8]

function About() {
    return (
        <section id="about" className="about">
            <img src={penguinSlide} alt="" className="about-penguin-slide" />
            <img src={penguinLanded} alt="" className="about-penguin-landed" />
            {trees.map((n) => (
                <img key={n} src={n === 2 || n === 7 ? treeDark : tree} alt="" className={`about-tree about-tree-${n}`} />
            ))}
            
            <img src={slope} alt="" className="about-slope" />
            <span className="about-puff about-puff-1" />
            <span className="about-puff about-puff-2" />
            <span className="about-puff about-puff-3" />
            <div className="about-content">
                <h2 className="about-title">Welcome to EngHacks!</h2>
                <p className="about-text">
                    Two days. Four streams. Build something that survives winter.
                </p>
                <ul className="about-chips">
                    {chips.map((chip) => (
                        <li key={chip}>{chip}</li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default About
