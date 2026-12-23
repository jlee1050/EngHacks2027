import './Navbar.css'
function Navbar() {
    return (
        <nav className="navbar">
            <a href="#" className="logo">
                <span className="logo-top">WATERLOO</span>
                <span className="logo-text">ENGHACKS</span>
            </a>

            <div className="nav-links">
                <a href="#about">About</a>
                <a href="#sponsors">Sponsors</a>
                <a href="#faq">FAQ</a>
                <a href="#contact">Contact Us</a>
                <a href="#apply" className="btn-apply">Apply</a>
            </div>
        </nav>
    )
}

export default Navbar
