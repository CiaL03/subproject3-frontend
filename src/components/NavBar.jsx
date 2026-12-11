// Imports
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import { useNavigate } from 'react-router-dom'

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
    );
}

export default NavBar