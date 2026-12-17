// Imported from react
import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { getPersonImg, getPersonPoster } from '../api/tmdb.js';
import CircularProgress from '@mui/joy/CircularProgress';
import Tooltip from '@mui/joy/Tooltip';

import Card from './Card.jsx';
import '../css/Persons.css'


const API = `http://localhost:3000/api/persons`;
const placeholder = '/user_icon.png'
// function Profession({person}) {
//     <span><em>{person.professions}</em>, </span>
// }

export function PersonOverview() {
    const { nconst } = useParams();
    const [ personDetails, setPersonDetails ] = useState(null);
    const [ imgSource, setImgSource ] = useState(null);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(`${API}/${nconst}`);
                if (!res.ok) throw new Error("status = " + res.status);

                const data = await res.json();
                setPersonDetails(data);
            } catch (err) {
                console.error("Error: " + err.message);
            }
        }
        load();

        async function load_img() {
            try {
                const url = await getPersonPoster(nconst);
                
                if (url === null || url === undefined) {
                    setImgSource(placeholder);
                    return;
                }
                setImgSource(url);
                return;
            } catch (error) {
                console.error(error);
                return;
            }  
        
        }
        load_img();
    }, [nconst]);



    if (personDetails === null) {
        return <p>LOADING...</p>
    }


    return (
        <div>
            <img src={imgSource}/>
            <h2>{personDetails.primaryName}</h2>
            <h4>{"("+ personDetails.birthYear}{personDetails.deathYear !== null ? ' - ' + personDetails.deathYear + ')' : ')'} </h4>

            {personDetails.avgNameRating !== null ? 
                <CircularProgress size='lg' determinate value={personDetails.avgNameRating * 10}>
                        {personDetails.avgNameRating * 10}%
                </CircularProgress>
                : <p>NO RATING</p>
            }
          
            <div>
                {personDetails.professions.length > 0 ?
                    <div>
                        <h4>PROFESSIONS</h4>
                        {personDetails.professions.join(', ')}
                    </div>
                    : null }
            </div>
            
            <PersonWords nconst={nconst}/>
            <br/>

            {personDetails.knownFor.length !== 0 ? 
                <KnownFor person={nconst} img_source={imgSource}/>
                : null
            }

            <Images nconst={nconst}/>
            
            
            <Credits person={nconst}/>
            
            <CoPlayers person={nconst}/>
        </div>
    );   
}

function Image({url}) {
    return (
        <div>
            <img src={url}/>
        </div>
    )
}

function Images({nconst}) {
    const [images,  setImages] = useState([]);

    
    useEffect(() => {
        async function load() {
            const images = await getPersonImg(nconst);
            setImages(images);
        }
        load();
    }, [nconst]);


    return (
        <div>
            <h4>IMAGES</h4>
            <div className='cast'>
                {images.map((i) => <Image key={i.file_path} url={`https://image.tmdb.org/t/p/w185${i.file_path}`} />)}
            </div>
        </div>
    );

}


// Person keywords
function PersonWord({freqWord}) {
    return(
        <span><em>{freqWord.word} ({freqWord.frequency})</em>, </span>
    );
}

function PersonWords({nconst}) {
    const [ personWords, setPersonWords ] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const url = `${API}/${nconst}/words`;
                const res = await fetch(url);
                if (!res.ok) throw new Error("status = " + res.status);

                const data = await res.json();
                setPersonWords(data.items);
            } catch (err) {
                console.error("Error: " + err.message);
            }
        }
        load();
    }, [nconst]);

    return(
        <div>
            {personWords.length > 0 ?
                <div>
                    <h4>PERSON WORDS</h4>
                    {personWords.map((p) => <PersonWord freqWord={p}/>)}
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
export function KnownFor({person}) {
    const { nconst } = useParams();
    const [ knownFor, setKnownFor ] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(`${API}/${nconst}`);
                if (!res.ok) throw new Error("status = " + res.status);

                const data = await res.json();

                setKnownFor(data.knownFor);
            } catch (err) {
                console.error("Error: " + err.message);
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
    const urlSplit = title.url.split('/');
    const tconst = urlSplit.pop();
    return (
        <Link to={`/titles/${tconst}`}>
            <Card header={title.primaryTitle} extra={title.characters} id={tconst}/>
        </Link>
    );
}

// All titles related to person
export function Credits({person}) {
    const { nconst } = useParams();
    const [ titles, setTitle ] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(`${API}/${nconst}/titles`);
                if (!res.ok) throw new Error("status = " + res.status);

                const data = await res.json();

                setTitle(data.items);
            } catch (err) {
                console.error("Error: " + err.message);
            }
        }
        load();
    },
    [nconst]);
    
    return (
        <div>
            {titles.length > 0 ?
                <div>
                    <h4>CREDITS</h4>
                    <div className='cast'>
                        {titles.map((t) => <CreditedTitle title={t}/>)}
                    </div>
                </div>
                : null }
        </div>
    );
}

    
function CoPlayer({coPlayer}) {
    const urlSplit = coPlayer.url.split('/');
    const nconst = urlSplit.pop();
    return (
        <Link to={`/persons/${nconst}`}>
            <Card header={coPlayer.primaryName} extra={'Freq: ' + coPlayer.frequency} id={nconst} type={'person'}/>
        </Link>
    );
}

export function CoPlayers({person}) {
    const { nconst } = useParams();
    const [ coPlayers, setCoPlayer ] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(`${API}/${nconst}/co-players?limit=10`);
                if (!res.ok) throw new Error("status = " + res.status);

                const data = await res.json();
                console.log(data)
                setCoPlayer(data.items);
            } catch (err) {
                console.error("Error: " + err.message);
            }
        }
        load();
    },[nconst]);

    return (
        <div>
            {coPlayers.length > 0 ?
                <div>
                    <h4>CO-STARS</h4>
                    <div className='cast'>
                        {coPlayers.map((c) => <CoPlayer coPlayer={c}/>)}
                    </div>
                </div>
                : null }
        </div>
    );
}


/*              Browsing             */

// Specific person
export function Person({person}) {
    const personUrlSplit = person.url.split('/');
    const nconst = personUrlSplit.pop()
    let years = `(${person.birthYear}-)`;

    if (person.deathYear !== null) {
        years = `(${person.birthYear} - ${person.deathYear})`;
    } else if (person.birthYear === null && person.deathYear === null) {
        years = ``;
    }

    const header = `${person.primaryName} ${years}`;

    // TODO: Add knownFor in extra
    // TODO: Add link to card that redirects to page for clicked person
    return (
        <div>
            <Link to={`/persons/${nconst}`}>
                <Card img_src={null} header={header} id={nconst} type={'person'}/>
            </Link>
            <p>{person.url}</p>
        </div>
    );
}



// TODO: Add pagination for list of persons
export function Persons() {
    const [ persons, setPersons ] = useState([]);
    const [counter, setCounter] = useState(0);
    const [total,   setTotal]   = useState(0);


    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(`${API}?limit=20&offset=${counter * 20}`);
                if (!res.ok) throw new Error("status = " + res.status);

                const data = await res.json();
                setTotal(data.total);
                setPersons(data.items);
            } catch (err) {
                console.error("Error: " + err.message);
            }
        }
        load();
    },[counter]);
    
    return(
        <div>
            {persons.length > 0 ?
                <div className='cast'>{persons.map((p) => <Person key={p.url} person={p}/>)}</div> : <p>Loading</p>}

            <p>Page {counter + 1}/{Math.ceil(total/20)}</p>
            <button onClick={() => setCounter(prev(counter, Math.ceil(total/20)))}>Previous Page</button>
            <button onClick={() => setCounter(next(counter, Math.ceil(total/20)))}>Next Page</button>
        </div>
    );
}

function next(counter, persons_len) {
  if (counter === persons_len - 1) {
    return 0;
  } else {
    return counter + 1;
  }
}

function prev(counter, persons_len) {
  if (counter === 0) {
    return persons_len - 1;
  } else {
    return counter - 1;
  }
}

// export default Persons