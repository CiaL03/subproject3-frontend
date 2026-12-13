// Imported from react
import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Imported components
import NavBar from './components/NavBar.jsx'
import Footer from './components/Footer.jsx'
import {PersonOverview, Persons} from './components/Persons.jsx'

// Imported CSS style sheets
import './css/App.css'

function App() {
  // Variables

  // Functions
  
  // What is returned on screen
  return (
    <div>
      {/* <NavBar/>
      <h1>Subproject 3: Frontend</h1>
      <Footer/> */}
      {/* <Persons /> */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Persons/>}/>
          <Route path="/persons/:nconst" element={<PersonOverview/>}/>
        </Routes>
      </BrowserRouter>
      {/* <PersonOverview/> */}
    </div>
  )
}

export default App
