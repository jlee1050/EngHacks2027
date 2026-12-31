import './Team.css'

// placeholder names until this year's team and photos are confirmed
const members = [
    { name: 'Name Surname', role: 'Overall Chair' },
    { name: 'Name Surname', role: 'Overall Chair' },
    { name: 'Name Surname', role: 'Software Director' },
    { name: 'Name Surname', role: 'Hardware Director' },
    { name: 'Name Surname', role: 'Integrated Director' },
    { name: 'Name Surname', role: 'Sustainability Director' },
    { name: 'Name Surname', role: 'Logistics Director' },
    { name: 'Name Surname', role: 'Sponsorship Director' },
]

function Team() {
    return (
        <section id="team" className="team">
            <div className="team-aurora team-aurora-teal"></div>
            <div className="team-aurora team-aurora-violet"></div>

            <h2 className="team-title">Meet the team</h2>
            <p className="team-subtitle">The people behind the weekend.</p>

            <ul className="team-grid">
                {members.map(({ name, role }, i) => (
                    <li key={i} className="team-card">
                        <div className="team-avatar"></div>
                        <h3 className="team-name">{name}</h3>
                        <p className="team-role">{role}</p>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default Team
