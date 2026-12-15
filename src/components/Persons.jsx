// Imported from react
import { useState, useEffect } from 'react'

import Card from './Card.jsx';

function Images() {
    // TODO: Fetch pictures of persons from TMDB
}

export function PersonOverview({person}) {
    // Name (birth_year - death_year)
    // Rating
    // Professions

    return (
        <div>
            <img></img>
            <p>
                Name
                Rating
                Professions
            </p>
            <PersonWords/>
            <KnownFor/>
            <Credits/>
            <CoPlayers/>
        </div>
    );   
}

// Person keywords
function PersonWords({person}) {

}

// Person known for titles ...
function KnownFor({person}) {
    
    return (
        <div>
            <Card/>
        </div>
    );
}

// All titles related to person
export function Credits({person}) {
    
    return (
        <div>
            <Card/>
        </div>
    );
}

export function CoPlayers({person}) {
    
    return (
        <div>
            <Card/>
        </div>
    );
}


/*              Browsing             */

// Specific person
function Person({person}) {
    // Name (birth_year - death_year)
    // Known_for

    return (
        <div>
            <Card/>
        </div>
    );
}

// List of persons
export function Persons() {

    return(
        <div>
            
            <p>Hello from Persons.jsx</p>
        </div>
    );
}

// export default Persons