import './FAQ.css'
import igloo from '../assets/faq/igloo.svg'
import penguin from '../assets/faq/penguin-peek.png'
import tree from '../assets/faq/tree.svg'

const faqs = [
    { q: 'Who can participate?', a: 'Any undergraduate engineering student at the University of Waterloo, regardless of year or program. Students on co-op or an off-term are welcome too.' },
    { q: 'When and where is it?', a: 'March 2027, in person at the University of Waterloo. Exact dates and buildings are coming soon.' },
    { q: 'How big can teams be?', a: 'Teams can have 1 to 4 people. Full teams get priority when sign-ups open.' },
    { q: 'What should I bring?', a: 'Your laptop, a charger and any accessibility items you need. We provide all tools and materials, and bringing your own competition materials leads to disqualification. The event runs over multiple days but not overnight, and submissions are due Saturday night.' },
    { q: 'Is there a virtual option?', a: 'No, all EngHacks events take place in person.' },
    { q: 'What if this is my first hackathon?', a: 'You will fit right in! Every stream is designed to be fun and challenging at any experience level.' },
    { q: 'Can I switch streams?', a: 'Possibly, if there is space, up until the day of the event. Once EngHacks starts, switching is closed.' },
    { q: 'How do I apply?', a: 'Use the Apply button at the top of the page. Spots are first come, first served, with priority for full teams.' },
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
