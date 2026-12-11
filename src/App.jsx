// Imported from react
import { useState, useEffect } from 'react'
import "bootstrap/dist/css/bootstrap.min.css";

import {
    BrowserRouter, Routes, Route, Outlet, NavLink, useNavigate, useLocation, useParams
} from "react-router";

import {
    Button, ButtonGroup, Nav, Navbar, NavDropdown, Form, InputGroup, Container, Row, Col
} from "react-bootstrap";

// Imported components
import { LogIn, Register } from './components/Authenticator.jsx'
import Browse from './components/Browse.jsx'
import Buttons from './components/Buttons.jsx'
import Card from './components/Card.jsx'
// import Footer from './components/Footer.jsx'
// import NavBar from './components/NavBar.jsx'
import Pagination from './components/Pagination.jsx'
import Persons from './components/Persons.jsx'
import Search from './components/Search.jsx'
import Titles from './components/Titles.jsx'
import { Bookmarks, Ratings, UserOverview } from './components/User.jsx'

// Imported CSS style sheets
//import './css/App.css'

function App() {
  // Variables

  // Functions
  
  // What is returned on screen
  // return (
  //   <div>
  //     <NavBar/>
  //     <h1>Subproject 3: Frontend</h1>
  //     <Footer/>
  //   </div>
  // )

  // return (
  //   <BrowserRouter>

  //     <Routes>
  
  //       <Route      path="/"            element={<Page/>} >
  
  //         <Route    index               element={<p>Home</p>/*<App/>*/} />
  
  //         <Route    path="browse"       element={<Browse/>} >
  //           <Route  path="titles"       element={<Titles/>}/>
  //           <Route  path="persons"      element={<Persons/>}/>
  //         </Route>
  
  //         <Route    path="search"       element={<Search/>} />
  
  //         <Route                        element={<Authenticator/>} >
  //           <Route  path="login"        element={<Login/>}/>
  //           <Route  path="create-user"  element={<CreateUser/>}/>
  //         </Route>
  
  //       </Route>
  
  //     </Routes>
              
  //   </BrowserRouter>
  // );

  return (
    <BrowserRouter>

      <Routes>

        <Route path="/"   element={<Page/>} >

          <Route index    element={<p>Home</p>} />

          <Route path="browse" element={<Browse />} />
          <Route path="titles" element={<Titles/>} />
          <Route path="persons" element={<Persons/>} />
          <Route path="search" element={<B />} />

          <Route path="login" element={<LogIn/>} />
          <Route path="register" element={<Register/>}/>
          
          <Route path="bookmarks" element={<Bookmarks/>} />
          <Route path="ratings" element={<Ratings/>} />
          {/* <Route path="users/:uconst" element={<UserOverview/>}>
            <Route path="bookmarks" element={<Bookmarks/>} />
            <Route path="ratings" element={<Ratings/>} />
          </Route> */}

        </Route>

      </Routes>
      
    </BrowserRouter>
  );
}

// What is shown on all pages
function Page() {
    return <>
        <Navbar expand="md">

            <Container>

                <Navbar.Brand as={NavLink} to="/">Home</Navbar.Brand>

                <Navbar.Toggle aria-controls="basic-navbar-nav"/>

                <Navbar.Collapse id="basic-navbar-nav">

                    <Nav variant="underline" className="me-auto">

                        {/* <Nav.Link as={NavLink} to="/browse">Browse</Nav.Link> */}

                        <NavDropdown title="Browse" id="basic-nav-dropdown">

                          {/* <NavDropdown.Item as={NavLink} to="/titles">Titles</NavDropdown.Item> */}

                          <NavDropdown title="Titles" as={NavLink} to="/titles" id="basic-nav-dropdown">
                            <NavDropdown.Item>
                              <NavDropdown.Item as={NavLink} to="/bookmarks">Bookmarks</NavDropdown.Item>
                              <NavDropdown.Item as={NavLink} to="/ratings">Ratings</NavDropdown.Item>
                            </NavDropdown.Item>
                          </NavDropdown>

                          <NavDropdown.Item as={NavLink} to="/persons">Persons</NavDropdown.Item>

                        </NavDropdown>

                        {/* <Nav.Link as={NavLink} to="/search">Search</Nav.Link> */}

                        {/* <Nav.Link as={NavLink} to="/login">Login</Nav.Link> */}

                    </Nav>

                    <Form inline>
                      <Form.Control
                            type="text"
                            placeholder="Search"
                          />
                      {/* <Row>
                        <Col>
                          <Form.Control
                            type="text"
                            placeholder="Search"
                          />
                        </Col>
                        <Col>
                          <Button type="submit">Q</Button>
                        </Col>
                      </Row> */}
                    </Form>

                    <Nav>
                      <Nav.Link as={NavLink} to="/login">Login</Nav.Link>
                    </Nav>

                </Navbar.Collapse>

            </Container>

        </Navbar>

        <Container className="my-5"> <Outlet/> </Container>
    </>
}

const A = () => <p> A </p>;
const B = () => <p> B </p>;
const C = () => <p> C </p>;
const D = () => <p> D </p>;

export default App
