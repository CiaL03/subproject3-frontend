// Imported from react
import { useState, useEffect, useReducer } from 'react'
import CircularProgress from '@mui/joy/CircularProgress';
import Tooltip from '@mui/joy/Tooltip';
import { Rating, IconButton } from '@mui/material';
import { Close } from '@mui/icons-material';
import { BookmarkButton } from './Buttons.jsx';
import Card from './Card.jsx';
import '../css/Titles.css'


const URL = 'http://localhost:3000'


/*          Title page           */
export function TitleOverview({title}) {
    // Name (release_date - end_date)
    // Rating (num_votes)
    // BUTTONS: Bookmark_title + Rate_title
    // Plot
    // Awards & nominations (if any)
    
    const [rateButton, setRateButton] = useState(false)
    
    function handleRate() {
        setRateButton(true);
    }

    return (
        <div>
            <div>
                {title.posterUrl !== null ? <img src={title.posterUrl}></img> : <p>No poster</p>}
                <p>{title.primaryTitle}</p>
            </div>
            
            
            {title.rating !== null ? 
                <Tooltip title={`${title.rating.votes} votes`}>
                    <CircularProgress size='lg' determinate value={title.rating.average * 10}>
                        {title.rating.average * 10}%
                    </CircularProgress>
                </Tooltip> :
                <p>NO RATING</p>
            }

            <BookmarkButton/>
            {rateButton ? 
            <div> 
                <Rating name='title-rating' defaultValue={5} max={10} size='large'/> 
                <IconButton aria-label="close" onClick={() => setRateButton(false)}>
                    <Close/>
                </IconButton>
            </div>  :
                <Rating onClick={handleRate} name='title-rating' max={1} size='large'/>}
            
            <p>{title.plot}</p>
            <p>
                AWARDS or NOMINATIONS: {title.awards ?? "none"}
            </p>

            <p>CAST</p>
            <Cast credit={title.credits}/>
            {/* 
            <p>SEASON OVERVIEW</p>
            <SeasonOverview/>
            */}
            <p>SIMILAR</p>
            <SimilarTitles title={title}/> 
        </div>
    );
}

function getRole(role) {
    return role.characters.length > 0 ? role.characters.join(', ') : (role.job ?? role.category);
}

function Cast({credit}) {
    let passedUrl = [];
    let combinedPeople = [];

    for (const c of credit) {
        if (passedUrl.includes(c.person.url)) {
            continue;
        }
        passedUrl.push(c.person.url);

        const filteredUrl = credit.filter((i) => i.person.url === c.person.url);
        if (filteredUrl.length > 1) {
            combinedPeople.push({ url: c.person.url, name: c.person.name, role: filteredUrl.map(getRole).join(', ')});
        } else {
            combinedPeople.push({ url: c.person.url, name: c.person.name, role: getRole(c)});
        }
    }
    
    return(
        <div className='cast'>
            {combinedPeople.map((c) => <Card header={c.name} extra={c.role}/>)}
        </div>
    );

}


// For TV-series (Overview)
function SeasonOverview({title}) {
    // Episode img (if no img, use title img)

    return (
        <div>
            <Card/>
        </div>
    );
}

// List of episodes in season
function SeasonEpisodes({title}) {
    
    return (
        <div>
            <Card/>
        </div>
    );
}

function SimilarTitle({title}) {
    return(
        <div><Card header={title.primaryTitle} extra={`Similarity Score ${title.similarityScore}, Common Genres ${title.commonGenres.join(', ')}`}/></div>
    );
}

function SimilarTitles({title}) {
    const [similarTitles, setSimilarTitles] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(`${URL}${title.url}/similar`);

                if(!res.ok){
                    return;
                }

                const data = await res.json();
                setSimilarTitles(data.items);
            } catch (error) {
                console.error(error);
                alert('Cannot reach server');
            }
            }
        load();
    }, [title.url]);

    return (
        <div className='cast'>
            {similarTitles.map((s) => <SimilarTitle title={s}/>)}
        </div>
    );
}


/*              Browsing             */

// Specific title card
function Title({title}) {

    return (
        <div>
            <Card header={title.primaryTitle} extra={`${title.startYear}${title.endYear !== null ? `- ${title.endYear}`: ''}`}/>
        </div>
    );
}

// List of titles
function Titles() {
    const [counter, setCounter] = useState(0);
    const [total,   setTotal]   = useState(0);
    const [titles,  setTitles]  = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(`${URL}/api/titles?limit=20&offset=${counter * 20}`);
                if (!res.ok){
                    return;
                }

                const data = await res.json();
                setTotal(data.total);
                setTitles(data.items);
            } catch (error) {
                console.error(error);
                alert('Cannot reach the server');
            }    
        }

        load();
    }, [counter]);

    return(
        <div>
            {titles.length > 0 ?
                <div className='cast'>{titles.map((t) => <Title title={t}/>)}</div> : <p>Loading</p>}

            <p>Page {counter + 1}/{Math.ceil(total/20)}</p>
            <button onClick={() => setCounter(prev(counter, Math.ceil(total/20)))}>Previous Page</button>
            <button onClick={() => setCounter(next(counter, Math.ceil(total/20)))}>Next Page</button>
        </div>
    );
}

function next(counter, titles_len) {
  if (counter === titles_len - 1) {
    return 0;
  } else {
    return counter + 1;
  }
}

function prev(counter, titles_len) {
  if (counter === 0) {
    return titles_len - 1;
  } else {
    return counter - 1;
  }
}

export default Titles