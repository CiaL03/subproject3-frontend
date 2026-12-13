// Imported from react
import { useState, useEffect, createContext } from 'react'
import { useParams } from 'react-router-dom'

import Card from './Card.jsx';

const API = `http://localhost:3000/api/persons`;

function Images({nconst, API_KEY}) {
    // TODO: Fetch pictures of persons from TMDB
    const KEY = "42c98bd3b759fa572c9711cf149cc55a";
    const [ id, setId ] = useState([]);
    const [ images, setImage ] = useState([]);

    useEffect(() => {
        async function getTmdbId() {
            try {
                const res = await fetch(`https://api.themoviedb.org/3/find/${nconst}?external_source=imdb_id&api_key=${KEY}`);
                if (!res.ok) throw new Error("status = " + res.status);

                const data = await res.json();
                console.log(data.person_results.id);

                setId(data.person_results.id);
            } catch (err) {
                console.log("Error: " + err.message);
            }
        }
        getTmdbId();

        async function loadImages() {
            try {
                const res = await fetch(`https://api.themoviedb.org/3/person/${id}/images?api_key=${KEY}`);
                if (!res.ok) throw new Error("status = " + res.status);

                const data = await res.json();
                console.log(data.results);

                setImage(data.results);
            } catch (err) {
                console.log("Error: " + err.message);
            }
        }
        loadImages();
    },
    [nconst]);

    return (
        <div>
            <h2>Image Gallery:</h2>
            {images.map((i) => (
                <img src={`https://image.tmdb.org/t/p/w185${i.file_path}`}></img>
            ))}
        </div>
    );
}

export function PersonOverview() {
    // Name (birth_year - death_year)
    // Rating
    // Professions

    // const API = `http://localhost:3000/api/persons`;

    // // const setNconst = useState([]);
    // //const nconst = "nm1500155";
    // const [ nconst, setNconst ] = useState([]);

    // useEffect(() => {
    //     async function load() {
    //         try {
    //             const res = await fetch(`${API}/${nconst}`);
    //             if (!res.ok) throw new Error("status = " + res.status);

    //             const data = await res.json();

    //             setNconst(data);
    //         } catch (err) {
    //             console.log("Error: " + err.message);
    //         }
    //     }
    //     load();
    // },
    // [nconst]);
    const { nconst } = useParams();
    //const nconst = "nm1500155";
    const [ personDetails, setPersonDetails ] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(`${API}/${nconst}`);
                if (!res.ok) throw new Error("status = " + res.status);

                const data = await res.json();
                console.log(data);

                setPersonDetails(data);
            } catch (err) {
                console.log("Error: " + err.message);
            }
        }
        load();
    },
    [nconst]);

    //const url = `person.url`
    {/* <img></img>
            <p>
                Name
                Rating
                Professions
            </p>
            <PersonWords/>
            <KnownFor/>
            <Credits/>
            <CoPlayers/> */}
    return (
        <div>
            {/* <p>Hello</p> */}
            <p>{personDetails.url}</p>
            <p>{personDetails.primaryName}</p>
            <p>Rating: {personDetails.avgNameRating}</p>
            <p>Professions: {personDetails.professions}</p> {/* TODO: Fix listed professions to have commas and spaces between elements in the array */}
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

export function Persons() {
    //const API_KEY = "";
    //const nconst = "nm2618862";

    const [ persons, setPersons ] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                // const res = await fetch(`${API}/persons`, {
                //     method: 'GET',
                //     headers: {'Content-Type': 'application/json'},
                //     body: JSON.stringify(persons)
                // });
                const res = await fetch(`${API}`);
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

// export default Persons