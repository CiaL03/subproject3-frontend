// Imported libraries
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import { useNavigate } from 'react-router-dom'

import "bootstrap/dist/css/bootstrap.min.css";

import {
    BrowserRouter, Routes, Route, Outlet, NavLink, useNavigate, useLocation
} from "react-router";

import {
    Button, ButtonGroup, Nav, Navbar, Container, Row, Col
} from "react-bootstrap";


import Browse from './Browse'
import Titles from './Titles'
import Persons from './Persons'
import Authenticator from './Authenticator'
import Search from './Search'
import {Login} from './Authenticator'
// import {CreateUser} from './Persons'
// What is shown on all pages
function Page() {
    return <>
        <Navbar expand="md">

            <Container>

                <Navbar.Brand as={NavLink} to="/">Home</Navbar.Brand>

                <Navbar.Toggle aria-controls="basic-navbar-nav"/>

                <Navbar.Collapse id="basic-navbar-nav">

                    <Nav variant="underline" className="me-auto">

                        <Nav.Link as={NavLink} to="/browse">Browse</Nav.Link>
                        <Nav.Link as={NavLink} to="/search">Search</Nav.Link>
                        <Nav.Link as={NavLink} to="/login">Login</Nav.Link>

                    </Nav>

                </Navbar.Collapse>

            </Container>

        </Navbar>

        <Container className="my-5"> <Outlet/> </Container>
    </>
}

// The legal routes that are accessible
function NavBar() {
    // Variables
    const navigate = useNavigate();
    // Functions

    // Screen
    return (
        <header>
            <h1>Subproject 3: Frontend</h1>
            <button onClick={() => navigate('/')}>HOME</button>
        </header>
        <BrowserRouter>

            <Routes>

                <Route          path="/"            element={<Page/>} >

                    <Route      index               element={<p>Home</p>/*<App/>*/} />

                    <Route      path="browse"       element={<Browse/>} >
                        <Route  path="titles"       element={<Titles/>}/>
                        <Route  path="persons"      element={<Persons/>}/>
                    </Route>

                    <Route      path="search"       element={<Search/>} />

                    <Route                          element={<Authenticator/>} >
                        <Route  path="login"        element={<Login/>}/>
                        {/* <Route  path="create-user"  element={<CreateUser/>}/> */}
                    </Route>

                </Route>

            </Routes>
            
        </BrowserRouter>
    );
}

// BrowserRouter + Routes   -   TODO: Implement after lecture
/*
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<App/>}>
        <Route index element={<p>Home</p>} />
        <Route path="one" element={<p>Page one</p>} />
        <Route path="two" element={<p>Page two</p>} />
        <Route path="three" element={<p>Page three</p>} />
        </Route>
    </Routes>
    </BrowserRouter>
*/

export default NavBar