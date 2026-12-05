import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Education from './pages/Education'
import Skills from './pages/Skills'
import Projects from './pages/Projects'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Volunteering from './pages/Volunteering'
import Certifications from './pages/Certifications'
import Experience from './pages/Experience'

const App = () => {
  return (
    <div className='bg-black min-h-screen'>
      {/* Blurred Background Circles */}
      <div className="w-80 h-64 bg-pink-400 rounded-full blur-[150px] absolute top-[20%] right-[5%] hidden md:block sm:w-64 sm:h-48 sm:top-[25%] sm:right-[3%]" />
      {/* <div className="w-80 h-64 bg-pink-400 rounded-full blur-[150px] absolute bottom-[-100px] right-[-200px] rotate-180 hidden md:block sm:w-[500px] sm:h-80 sm:right-[-150px]" /> */}
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/education" element={<Education />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/experience" element={<Experience/>} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/volunteering" element={<Volunteering />} />
        <Route path="/certifications" element={<Certifications />} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
