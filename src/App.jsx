import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Streams from './components/Streams'
import Sponsors from './components/Sponsors'
import FAQ from './components/FAQ'
import Team from './components/Team'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <h1>EngHacks 2027</h1>
        <Hero />
        <About />
        <Streams />
        <Sponsors />
        <FAQ />
        <Team />
      </main>
      <Footer />
    </>
  )
}

export default App
