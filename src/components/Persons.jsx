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

    // function years(){
    //     const years = "";
    //     if (`${person.birthYear}` !== null && `${person.deathYear}` !== null) {
    //         years = `${person.birthYear}-${person.deathYear}`
    //     } else if (`${person.deathYear}` === null) {
    //         years = `${person.birthYear}-`
    //     }
    // }
    // const years = {}
    // const bYear = "";
    // const header = `${person.primaryName} (${years})`
    // if (`${person.birthYear}` !== null && `${person.deathYear}` !== null) {
    //     header = `${person.primaryName} (${person.birthYear}-${person.deathYear})`
    // } else if (`${person.deathYear}` === null) {
    //     header = `${person.primaryName} (${person.birthYear}-)`
    // } else {
    //     header = `${person.primaryName}`
    // }
    const header = `${person.primaryName} (${person.birthYear}-${person.deathYear})`;
    const extra = "";

    // TODO: Fix (birthYear-deathYear) to show nothing if null
    // TODO: Add knownFor in extra
    return (
        <div>
            <Card header={header} /*extra={knownFor}*//>
            <p>{person.url}</p>
        </div>
    );
}

// List of persons
function PersonsList({persons}) {

    return(
        <div>
            { persons.map((p) => <p><Person person={p}/></p>)}
        </div>
    );
}

// function A({b}) {
//     return (
//         <div>
//             <p>Hello {b.length}</p>
//             {b.map((p) => <p>{p.url}</p>)}
//         </div>
//     );
// }

function Persons() {
    //const API_KEY = "";
    //const nconst = "nm2618862";
    const API = `http://localhost:3000/api`;

    const [ persons, setPersons ] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                // const res = await fetch(`${API}/persons`, {
                //     method: 'GET',
                //     headers: {'Content-Type': 'application/json'},
                //     body: JSON.stringify(persons)
                // });
                const res = await fetch(`${API}/persons`);
                if (!res.ok) throw new Error("status = " + res.status);

                const data = await res.json();
                //if (data === null) throw new Error("unexpected data");

                setPersons(data.items);
            } catch (err) {
                console.log("Error: " + err.message);
            }
        }
        load();
    },
    []);
    
    return(
        <div>
            <p>There are {persons.length} persons.</p>
            <PersonsList persons={persons} />
            {/* <A b={persons}/> */}
        </div>
    );
}

export default Persons