// Imported from react
import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Imported components
import NavBar from './components/NavBar.jsx'
import Footer from './components/Footer.jsx'
import {PersonOverview, Persons} from './components/Persons.jsx'
import { LogIn, LogOut, Register } from './components/Authenticator.jsx'
import {getUser} from './api/users.js'
import { EditUser } from './components/User.jsx'


// Imported CSS style sheets
import './css/App.css'

function App() {
  // Variables
  const [userLink, setUserLink] = useState(localStorage.getItem('userLink'));
  const [user, setUser] = useState(null);

  
  // Functions
  function handleLogin(link) {
    localStorage.setItem('userLink', link);
    setUserLink(link);
  }

  function handleUpdate(data) {
    setUser(data);
    console.log(data);
  }

  function handleLogOut() {
    localStorage.removeItem('userLink');
    setUserLink(null);
    setUser(null);
  }
  
  useEffect(() => {
    if (!userLink) {
      return;
    }
    async function load() {
      const get_user = await getUser(userLink);
      setUser(get_user);
    }

    load();
  }, [userLink])
  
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
//       {user !== null ? <EditUser user={user} onUpdate={handleUpdate}/> : <LogIn onLogin={handleLogin}/>}
//       <LogOut onLogOut={handleLogOut}/>
      <Footer/>
    </div>
  )
}

export default App
