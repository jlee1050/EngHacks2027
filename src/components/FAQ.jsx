import './FAQ.css'
import igloo from '../assets/faq/igloo.svg'
import penguin from '../assets/faq/penguin-peek.png'
import tree from '../assets/faq/tree.svg'

const faqs = [
    { q: 'Who can participate?', a: 'Any undergraduate engineering student at the University of Waterloo, regardless of year or program.' },
    { q: 'When and where is it?', a: 'March 2027, in person at the University of Waterloo. Exact dates and location are coming soon.' },
    { q: 'How big can teams be?', a: 'Team size details are coming soon.' },
    { q: 'What should I bring?', a: 'A full packing list is coming soon.' },
    { q: 'Is there a virtual option?', a: 'No, EngHacks 2027 is fully in person.' },
    { q: 'How do I apply?', a: 'Use the Apply button at the top of the page.' },
]

function FAQ() {
    return (
        <section id="faq" className="faq">
            <div className="faq-aurora faq-aurora-teal"></div>
            <div className="faq-aurora faq-aurora-violet"></div>

            <div className="faq-scene">
                <div className="faq-ground"></div>
                <img src={tree} alt="" className="faq-tree-1" />
                <img src={tree} alt="" className="faq-tree-2" />
                <img src={tree} alt="" className="faq-tree-3" />
                <img src={tree} alt="" className="faq-tree-4" />
                <img src={tree} alt="" className="faq-tree-5" />
                <img src={tree} alt="" className="faq-tree-6" />
                <img src={igloo} alt="" className="faq-igloo" />
                <img src={penguin} alt="" className="faq-penguin" />
                <div className="faq-fade"></div>
            </div>

            <div className="faq-content">
                <h2 className="faq-title">FAQ</h2>
                {/* a shared name lets only one answer be open at a time */}
                {faqs.map(({ q, a }, i) => (
                    <details key={q} name="faq" className="faq-item" open={i === 0}>
                        <summary>{q}</summary>
                        <p>{a}</p>
                    </details>
                ))}
            </div>
        </section>
    )
}

export default FAQ
