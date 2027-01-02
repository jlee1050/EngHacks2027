import './Streams.css'
import gear from '../assets/streams/gear.svg'
import rings from '../assets/streams/rings.svg'
import leaf from '../assets/streams/leaf.svg'
import { useEffect, useRef, useState } from 'react'

const streams = [
    { title: 'Hardware', icon: gear, text: 'Build a mechanical prototype that solves the problem.' },
    { title: 'Software', text: 'Ship a software project for the posed problem.' },
    { title: 'Integrated', icon: rings, text: 'Hardware and software together in one working prototype.' },
    { title: 'Sustainability', icon: leaf, text: 'Tackle a large scale engineering problem.' },
]

function Streams() {
    const cardsRef = useRef(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const cards = cardsRef.current
        // On phones the stacked cards are taller than the screen, so ask for less
        const amount = 0.9 * Math.min(1, window.innerHeight / cards.offsetHeight)

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.intersectionRatio >= amount) {
                    setVisible(true)
                    observer.disconnect()
                }
            },
            { threshold: [0, amount] }
        )
        observer.observe(cards)
        return () => observer.disconnect()
    }, [])
    return (
        <section id="streams" className="streams">
            <h2 className="streams-title">Pick your stream</h2>
            <p className="streams-sub">Four challenges. One weekend.</p>

            <ul ref={cardsRef} className={visible ? 'streams-cards is-visible' : 'streams-cards'}>
                {streams.map(({ title, icon, text }, i) => (
                    <li key={title} className="stream-card">
                        <div className="stream-top">
                            {icon ? (
                                <img src={icon} alt="" className={title === 'Sustainability' ? 'stream-icon stream-leaf' : 'stream-icon'} />
                            ) : (
                                <span className="stream-icon stream-code">{'</>'}</span>
                            )}
                            <span className="stream-number">0{i + 1}</span>
                        </div>
                        <h3>{title}</h3>
                        <p>{text}</p>
                        <span className="stream-explore">Explore &gt;</span>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default Streams