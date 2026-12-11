// Imported from react
import { useState, useEffect } from 'react'

// Imported components
import NavBar from './components/NavBar.jsx'
import Footer from './components/Footer.jsx'
import { LogIn, LogOut, Register } from './components/Authenticator.jsx'
import {getUser} from './api/users.js'
import { EditUser } from './components/User.jsx'
import Titles from './components/Titles.jsx'

// Imported CSS style sheets
import './css/App.css'
import { TitleOverview } from './components/Titles.jsx'


function App() {
  // Variables
  const [userLink, setUserLink] = useState(localStorage.getItem('userLink'));
  const [user, setUser] = useState(null);

  const [testTitle, setTestTitle] = useState(null);

  
  // Functions
  function handleLogin(link) {
    localStorage.setItem('userLink', link);
    setUserLink(link);
  }

  // function handleUpdate(data) {
  //   setUser(data);
  //   console.log(data);
  // }

  // function handleLogOut() {
  //   localStorage.removeItem('userLink');
  //   setUserLink(null);
  //   setUser(null);
  // }

  

  // async function loadTitle () {
 
  //   const res = await fetch(`${URL}/api/titles/tt5343512`, {
  //           headers:  {'Content-Type': 'application/json'},
  //   })

  //   if (!res.ok){
  //       return;
  //   }
  //   const data = await res.json()
  //   console.log(data)
  //   setTestTitle(data);
  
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
      <NavBar/>
      <h1>Subproject 3: Frontend</h1>
      {/* {user !== null ? <EditUser user={user} onUpdate={handleUpdate}/> : <LogIn onLogin={handleLogin}/>}
      <LogOut onLogOut={handleLogOut}/> */}
      {/* <button onClick={loadTitle}>LOAD TITLE</button>
      {testTitle !== null ?<TitleOverview title={testTitle}/> : null} */}
      <Titles titles={testTitle}/>
      <Footer/>
    </div>
  )
}

export default App
