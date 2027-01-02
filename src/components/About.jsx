import './About.css'
import penguinSlide from '../assets/about/penguin-slide.png'
import penguinLanded from '../assets/about/penguin-landed.png'
import tree from '../assets/about/tree.svg'

const chips = ['2 DAYS', '4 STREAMS', 'IN PERSON']
const trees = [1, 2, 3, 4, 5, 6, 7, 8]

function About() {
    return (
        <section id="about" className="about">
            <img src={penguinSlide} alt="" className="about-penguin-slide" />
            <img src={penguinLanded} alt="" className="about-penguin-landed" />
            {trees.map((n) => (
                <img key={n} src={tree} alt="" className={`about-tree about-tree-${n}`} />
            ))}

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
