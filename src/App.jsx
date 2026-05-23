import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Highlight from './components/Highlight'
import Showcase from './components/Showcase'
import XDRSimulator from './components/XDRSimulator'
import PortsShowcase from './components/PortsShowcase'
import Customizer from './components/Customizer'
import Footer from './components/Footer'

import Lenis from 'lenis'

const App = () => {

const lenis = new Lenis();

// Use requestAnimationFrame to continuously update the scroll
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);
  return (
    <div className="bg-black overflow-hidden selection:bg-indigo-500 selection:text-white">
      <Navbar/>
      <Hero/>
      <Highlight/>
      <Showcase/>
      <XDRSimulator/>
      <PortsShowcase/>
      <Customizer/>
      <Footer/> 
    </div>
  )
}

export default App
