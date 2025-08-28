import React, { useState } from 'react'
import Header from './components/Header'
import Cards from './components/Cards'
import Home from './components/Pages/Home'
import About from './components/Pages/About'
import Projects from './components/Pages/Projects'
import Contact from './components/Pages/Contact'
import Footer from './components/Pages/Footer'

const App = () => {
  return (
    <div className='text-center border w-full'>
      <Header />
      <Home />
      <About />
      <Projects />
      <Contact />
      <Footer />
       {/* <Cards />*/}

    </div>
  )
}

export default App