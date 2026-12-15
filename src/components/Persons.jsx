// Imported from react
import { useState, useEffect, createContext } from 'react'
import { Link, useParams } from 'react-router-dom'

import Card from './Card.jsx';

const API = `http://localhost:3000/api/persons`;

function Images({nconst}) {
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

// function Profession({person}) {
//     <span><em>{person.professions}</em>, </span>
// }

export function PersonOverview() {
    const { nconst } = useParams();
    //const nconst = "nm1500155";
    const KEY = "42c98bd3b759fa572c9711cf149cc55a";
    const [ personDetails, setPersonDetails ] = useState([]);
    const [ id, setId ] = useState([]);
    const [ images, setImage ] = useState([]);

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
                console.log(data.profiles);

                setImage(data.profiles);
            } catch (err) {
                console.log("Error: " + err.message);
            }
        }
        loadImages();
    },
    [nconst, id, KEY]);

    // useEffect(() => {
    //     async function getTmdbId() {
    //         try {
    //             const res = await fetch(`https://api.themoviedb.org/3/find/${nconst}?external_source=imdb_id&api_key=${KEY}`);
    //             if (!res.ok) throw new Error("status = " + res.status);

    //             const data = await res.json();
    //             console.log(data.person_results.id);

    //             setId(data.person_results.id);
    //         } catch (err) {
    //             console.log("Error: " + err.message);
    //         }
    //     }
    //     getTmdbId();
    // },
    // [nconst]);

    // useEffect(() => {
    //     async function loadImages() {
    //         try {
    //             const res = await fetch(`https://api.themoviedb.org/3/person/${id}/images?api_key=${KEY}`);
    //             if (!res.ok) throw new Error("status = " + res.status);

    //             const data = await res.json();
    //             console.log(data.results);

    //             setImage(data.results);
    //         } catch (err) {
    //             console.log("Error: " + err.message);
    //         }
    //     }
    //     loadImages();
    // },
    // [id]);

    return (
        <div>
            {/* <p>Hello</p> */}
            <p>{personDetails.url}</p>
            <div>
                {images.file_path && (
                    <img src={`https://image.tmdb.org/t/p/w185${images.file_path}`}></img>
                )}
            </div>
            <h2>{personDetails.primaryName}</h2>
            <p>Rating: {personDetails.avgNameRating}</p>

            {/* TODO: Fix listed professions to have commas and spaces between elements in the array */}
            {/* <div>
                {personDetails.professions.length > 0 ?
                    <div>
                        Professions: {personDetails.professions.map((p) => <Profession person={p}/>)}
                    </div>
                    : null }
            </div> */}
            {/* <p>Professions: {personDetails.professions.map((p) => <Profession person={p}/>)}</p> */}
            <p>Professions: {personDetails.professions}</p>
            
            <PersonWords person={nconst}/>
            <br/>
            <KnownFor person={nconst}/>
            {/* <Images nconst={nconst}/> */}
            <h3>Credits</h3>
            <Credits person={nconst}/>
            <h3>Co Players</h3>
            <CoPlayers person={nconst}/>
            <div>
                <h2>Image Gallery:</h2>
                {images.map((i) => (
                    <img src={`https://image.tmdb.org/t/p/w185${i.file_path}`}></img>
                ))}
            </div>
        </div>
    );   
}

// Person keywords
function PersonWord({person}) {
    return(
        <span><em>{person.word}</em>, </span>
    );
}

function PersonWords({person}) {
    const { nconst } = useParams();
    const [ personWords, setPersonWords ] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(`${API}/${nconst}/words`);
                if (!res.ok) throw new Error("status = " + res.status);

                const data = await res.json();
                console.log(data.items);

                setPersonWords(data.items);
            } catch (err) {
                console.log("Error: " + err.message);
            }
        }
        load();
    },
    [nconst]);

    return(
        <div>
            {personWords.length > 0 ?
                <div>
                    Person words: {personWords.map((p) => <PersonWord person={p}/>)}
                </div>
                : null }
        </div>
    );
}

function KnownForTitle({title}) {
    return(
        <span><em>{title.primaryTitle}</em>, </span>
    );
}

// Person known for titles ...
function KnownFor({person}) {
    const { nconst } = useParams();
    const [ knownFor, setKnownFor ] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(`${API}/${nconst}`);
                if (!res.ok) throw new Error("status = " + res.status);

                const data = await res.json();
                console.log(data.knownFor);

                setKnownFor(data.knownFor);
            } catch (err) {
                console.log("Error: " + err.message);
            }
        }
        load();
    },
    [nconst]);

    return(
        <div>
            {knownFor.length > 0 ?
                <div>
                    Known For: {knownFor.map((t) => <KnownForTitle title={t}/>)}
                </div>
                : null }
        </div>
    );
}

function CreditedTitle({title}) {
    return (
        <Card header={title.primaryTitle} extra={title.characters}/>
    );
}

// All titles related to person
function Credits({person}) {
    const { nconst } = useParams();
    const [ titles, setTitle ] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(`${API}/${nconst}/titles`);
                if (!res.ok) throw new Error("status = " + res.status);

                const data = await res.json();
                console.log(data.items);

                setTitle(data.items);
            } catch (err) {
                console.log("Error: " + err.message);
            }
        }
        load();
    },
    [nconst]);
    
    return (
        <div>
            {titles.length > 0 ?
                <div>
                    {titles.map((t) => <CreditedTitle title={t}/>)}
                </div>
                : null }
        </div>
    );
}

function CoPlayer({coPlayer}) {
    return (
        <Card header={coPlayer.primaryName}/>
    );
}

function CoPlayers({person}) {
    const { nconst } = useParams();
    const [ coPlayers, setCoPlayer ] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(`${API}/${nconst}/co-players`);
                if (!res.ok) throw new Error("status = " + res.status);

                const data = await res.json();
                console.log(data.items);

                setCoPlayer(data.items);
            } catch (err) {
                console.log("Error: " + err.message);
            }
        }
        load();
    },
    [nconst]);

    return (
        <div>
            {coPlayers.length > 0 ?
                <div>
                    {coPlayers.map((c) => <CoPlayer coPlayer={c}/>)}
                </div>
                : null }
        </div>
    );
}


/*              Browsing             */

// Specific person
function Person({person}) {
    // const personUrlSplit = person.url.split('/');
    let years = `(${person.birthYear}-)`;

    if (person.deathYear !== null) {
        years = `(${person.birthYear} - ${person.deathYear})`;
    } else if (person.birthYear === null && person.deathYear === null) {
        years = ``;
    }

    const header = `${person.primaryName} ${years}`;
    const extra = "";

    // TODO: Add knownFor in extra
    // TODO: Add link to card that redirects to page for clicked person
    return (
        <div>
            {/* <Link to={`/persons/${personUrlSplit.pop}`}> */}
                <Card header={header} /*extra={knownFor}*//>
            {/* </Link> */}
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

// TODO: Add pagination for list of persons
export function Persons() {
    const [ persons, setPersons ] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(`${API}`);
                if (!res.ok) throw new Error("status = " + res.status);

                const data = await res.json();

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
        </div>
    );
}

// export default Persons