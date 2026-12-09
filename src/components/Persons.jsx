// Imported from react
import { useState, useEffect } from 'react'

import Card from './Card.jsx';

function Images({nconst, API_KEY}) {
    // TODO: Fetch pictures of persons from TMDB
    const [ images, setImage ] = useState([]);
}

function PersonOverview({person}) {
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
function Credits({person}) {
    
    return (
        <div>
            <Card/>
        </div>
    );
}

function CoPlayers({person}) {
    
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
            {/* <Card/> */}
            <p>{person.url}</p>
        </div>
    );
}

// List of persons
function PersonsList({persons}) {

    return(
        <div>
            {/* <Person /* TODO: Loop them */ /> */}
            { persons.map((p) => <p><Person person={p}/></p>)}
        </div>
    );
}

function Persons() {
    //const API_KEY = "";
    //const nconst = "nm2618862";
    //const URL = `http://localhost:3000/api/persons/`;

    const [ persons, setPersons ] = useState([]);

    // useEffect(() => {
    //     async function load() {
    //         try {
    //             const res = await fetch(URL);
    //             if (!res.ok) throw new Error("status = " + res.status);

    //             const data = await res.json();
    //             //if (data === null) throw new Error("unexpected data");

    //             setPersons(data.results);
    //         } catch (err) {
    //             console.log("Error: " + err.message);
    //         }
    //     }
    //     load();
    // },
    // []);

    useEffect(() => {
        fetch(`http://localhost:3000/api/persons/`)
        .then(res => res.json())
        .then(data => setPersons(data.resutls));
        },
        []
    );
    
    return(
        <div>
            <PersonsList persons={persons} />
        </div>
    );
}

export default Persons