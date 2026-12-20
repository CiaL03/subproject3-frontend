// Imported from react
import { useState, useEffect } from 'react'

import "bootstrap/dist/css/bootstrap.min.css";
import { Routes, Route, Outlet, NavLink, Link } from "react-router";
import { Nav, Navbar, NavDropdown, Container } from "react-bootstrap";

// Imported components

import {getUser, logOut} from './api/users.js';


import Login from './pages/Login.jsx'
import Registration from './pages/Registration.jsx';
import UserPage from './pages/User.jsx';
import ChangePassword from './pages/ChangePassword.jsx';
import EditUser from './pages/EditUser.jsx';
import BrowseTitles from './pages/BrowseTItles.jsx';
import BrowsePersons from './pages/BrowsePersons.jsx';
import OverviewTitle from './pages/OverviewTitle.jsx';
import { AccountCircle } from '@mui/icons-material';
import EpisodeOverview from './pages/EpisodesOverview.jsx';
import OverviewPerson from './pages/OverviewPerson.jsx';
import Search from './pages/Search.jsx';
import Home from './pages/Home.jsx'

// Imported CSS style sheets
//import './css/App.css'

function App() {
  // Variables
  const [userLink, setUserLink] = useState(localStorage.getItem('userLink'));
  const [user, setUser] = useState(null);
  
  const uconst = userLink ? userLink.split('/').pop() : null;

  // Functions
  function handleLogin(link) {
    localStorage.setItem('userLink', link);
    setUserLink(link);
  }

  function handleUpdate(data) {
    setUser(data);
  }

  async function handleLogOut() {
    await logOut();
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
      if (get_user === null) handleLogOut();
      setUser(get_user);
    }

    load();
  }, [userLink])
  
  const noUser = userLink ? <p>Loading</p> : <Login onLogin={handleLogin}/>
  // What is returned on screen
  return (
      <Routes>

        <Route path="/"   element={<Page user={uconst} onLogOut={handleLogOut}/>} >

          <Route index    element={<Home />} />

          <Route path="about" element={<A />} />
          {/* <Route path="browse" element={<Browse />} /> */}
          {/* <Route path="search" element={<B />} /> */}

          {/* Login routes */}
          <Route path="login" element={<Login onLogin={handleLogin}/>} />
          <Route path="register" element={<Registration/>}/>
        
          {/* User routes */}
          <Route path="users/:uconst" element={user ? <UserPage user={user} handleLogOut={handleLogOut}/> : noUser}/>

          <Route path="users/:uconst/edit-user" element={user ? <EditUser user={user} handleUpdate={handleUpdate}/> : noUser}/>
          <Route path="users/:uconst/change-password" element={user ? <ChangePassword user={user}/> : noUser}/>

          <Route path="users/:uconst/search-history" element={<B />} />

          {/* Titles routes */}
          <Route path="titles" element={<BrowseTitles/>} />
          <Route path="titles/:tconst" element={<OverviewTitle user={user}/>} />
          <Route path='/titles/:tconst/:query' element={<EpisodeOverview />}/>
          {/* <Route path="titles/:tconst/actors" element={<Cast/>} /> */}
          {/* <Route path="titles/:tconst/similar" element={<SimilarTitles/>} /> */}
          {/* <Route path="titles/:tconst/seasons" element={<SeasonOverview/>} /> */}

          {/* Persons routes */}
          <Route path="persons" element={<BrowsePersons/>} />
          <Route path="persons/:nconst" element={<OverviewPerson user={user}/>} />
          {/* <Route path="persons/:nconst/titles" element={<Credits/>} /> */}
          {/* <Route path="persons/:nconst/co-players" element={<CoPlayers/>} /> */}

          <Route path='search' element={<Search />}/>

        </Route>

      </Routes>
  );
}

// TODO: Implement About page

// What is shown on all pages
function Page({user, onLogOut}) {
    return <>
        <Navbar expand="md">

            <Container>

                <Navbar.Brand as={NavLink} to="/">Home</Navbar.Brand>

                <Navbar.Toggle aria-controls="basic-navbar-nav"/>

                <Navbar.Collapse id="basic-navbar-nav">

                    <Nav variant="underline" className="me-auto">

                        <Nav.Link as={NavLink} to="/about">About</Nav.Link>

                        <NavDropdown title="Browse" id="basic-nav-dropdown">

                          <NavDropdown.Item as={NavLink} to="/titles">Titles</NavDropdown.Item>

                         

                          <NavDropdown.Item as={NavLink} to="/persons">Persons</NavDropdown.Item>

                        </NavDropdown>

                        <Nav.Link as={NavLink} to="/search">Search</Nav.Link>

                    </Nav>

                   

                    <Nav variant="underline" >
                      {user ? 
                        <NavDropdown id='user-nav-dropdown' title={<AccountCircle fontSize='large' />}>
                          <NavDropdown.Item as={NavLink} to={`/users/${user}`}>User Information</NavDropdown.Item>
                          <NavDropdown.Item as={Link} onClick={onLogOut} to='/'>Log Out</NavDropdown.Item>
                        </NavDropdown>
                        :
                        <>
                          <Nav.Link as={NavLink} to="/login">Login</Nav.Link>
                          <Nav.Link as={NavLink} to='/register'>Register</Nav.Link>
                        </>}
                    </Nav>

                </Navbar.Collapse>

            </Container>

        </Navbar>

        <Container className="my-5"> <Outlet/> </Container>
    </>
}

const A = () => <p> A </p>;
const B = () => <p> B </p>;

export default App
