import './Team.css'

// placeholder names until this year's team and photos are confirmed
const members = [
    { name: 'Name Surname', role: 'Commissioner' },
    { name: 'Name Surname', role: 'Commissioner' },
    { name: 'Name Surname', role: 'Software/Front-End Director' },
    { name: 'Name Surname', role: 'Software/Front-End Director' },
    { name: 'Name Surname', role: 'Front-End Director' },
    { name: 'Name Surname', role: 'Back-End Director' },
    { name: 'Name Surname', role: 'Hardware Director' },
    { name: 'Name Surname', role: 'Hardware Director' },
    { name: 'Name Surname', role: 'Hardware Director' },
    { name: 'Name Surname', role: 'Integrated Director' },
    { name: 'Name Surname', role: 'Integrated Director' },
    { name: 'Name Surname', role: 'Integrated Director' },
    { name: 'Name Surname', role: 'CAGE/CHE Director' },
    { name: 'Name Surname', role: 'CAGE/CHE Director' },
    { name: 'Name Surname', role: 'Marketing Director' },
    { name: 'Name Surname', role: 'Marketing Director' },
    { name: 'Name Surname', role: 'VPSL' },
    { name: 'Name Surname', role: 'VPSL' },
]

function Team() {
    return (
        <section id="team" className="team">
            <div className="team-aurora team-aurora-teal"></div>
            <div className="team-aurora team-aurora-violet"></div>

            <h2 className="team-title">Meet the team</h2>
            <p className="team-subtitle">The people behind the weekend.</p>

            <div className="team-scroller">
                <div className="team-track">
                    {/* the second, hidden copy makes the loop seamless */}
                    {[false, true].map((isCopy) => (
                        <ul key={String(isCopy)} className="team-list" aria-hidden={isCopy}>
                            {members.map(({ name, role }, i) => (
                                <li key={i} className="team-card">
                                    <div className="team-avatar"></div>
                                    <h3 className="team-name">{name}</h3>
                                    <p className="team-role">{role}</p>
                                </li>
                            ))}
                        </ul>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Team
