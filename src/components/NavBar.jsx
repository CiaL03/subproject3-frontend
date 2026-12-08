// Imported libraries
import React from "react";
import ReactDOM from "react-dom/client";

import "bootstrap/dist/css/bootstrap.min.css";

import {
    BrowserRouter, Routes, Route, Outlet, NavLink, useNavigate, useLocation
} from "react-router";

import {
    Button, ButtonGroup, Nav, Navbar, Container, Row, Col
} from "react-bootstrap";

function Page() {
    return (
        <Navbar expand="md">
            <Container>
                <Navbar></Navbar>
            </Container>
        </Navbar>
    )
}

function NavBar() {
    // Variables

    // Functions

    // Screen
    return (
        <BrowserRouter>
            <Routes>
                <Route          path="/"            element={<Page/>} >

                    <Route      index               element={<App/>} />

                    <Route      path="browse"       element={<Browse/>} >
                        <Route  path="titles"       element={<Titles/>}/>
                        <Route  path="persons"      element={<Persons/>}/>
                    </Route>

                    <Route      path="search"       element={<Search/>} />

                    <Route                          element={<Authenticator/>} >
                        <Route  path="login"        element={<Login/>}/>
                        <Route  path="create-user"  element={<CreateUser/>}/>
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