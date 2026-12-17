// Imported from react
import { useState, useEffect } from 'react'
import CircularProgress from '@mui/joy/CircularProgress';
import Tooltip from '@mui/joy/Tooltip';
import { Rating, IconButton } from '@mui/material';
import { Close } from '@mui/icons-material';
import { BookmarkButton } from './Buttons.jsx';
import Card from './Card.jsx';
import { Link, useParams, useSearchParams} from 'react-router'
import '../css/Titles.css'


const URL = 'http://localhost:3000'


/*          Title page           */
export function TitleOverview() {
    const {tconst}                          = useParams();
    const [rateButton, setRateButton]       = useState(false)
    const [titleDetails, setTitleDetails]   = useState(null);

    useEffect(() => {
        async function  load() {
         
            try {
                const res = await fetch(`${URL}/api/titles/${tconst}`);
        
                if (!res.ok){
                    return;
                }
                const data = await res.json();
                setTitleDetails(data);

            } catch (error) {
                console.error(error);
                alert('Cannot reach the server');
            } 
          
        }
        load()
    }, [tconst]);
    
    function handleRate() {
        setRateButton(true);
    }

    if(titleDetails === null) {
        return <p>LOADING</p>
    }

    return (
        <div>
            <div>
                <img src={titleDetails.posterUrl} id={tconst}/>
                <p>{titleDetails.primaryTitle}</p>
            </div>
            
            
            {titleDetails.rating !== null ? 
                <Tooltip title={`${titleDetails.rating.votes} votes`}>
                    <CircularProgress size='lg' determinate value={titleDetails.rating.average * 10}>
                        {titleDetails.rating.average * 10}%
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
            
            <p>{titleDetails.plot}</p>
            <p>
                AWARDS or NOMINATIONS: {titleDetails.awards ?? "none"}
            </p>

            <p>CAST</p>
            <Cast credit={titleDetails.credits}/>
            
            <p>SEASON OVERVIEW</p>
            <Seasons title={titleDetails}/>
           
            
            <SimilarTitles title={titleDetails}/> 
        </div>
    );
}

function getRole(role) {
    return role.characters.length > 0 ? role.characters.join(', ') : (role.job ?? role.category);
}

function CastMember({member}) {
    const urlSplit = member.url.split('/');
    const nconst = urlSplit.pop();
    return (
        <Link to={`/persons/${nconst}`}>
            <div>
                <Card header={member.name} extra={member.role} id={nconst} type={'person'}/>
            </div>
        </Link>
    )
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
    
    console.log(combinedPeople);
    return(
        <div className='cast'>
            {combinedPeople.map((c) => <CastMember member={c}/>)}
        </div>
    );

}

function Episode({episode}) {
    const urlSplit = episode.url.split('/');
    const tconst = urlSplit.pop();
    return (
        <Link to={`/titles/${tconst}`}>
            <div className='cast'>
                {episode.posterUrl !== null ? <img src={episode.posterUrl} onError={(e) => {e.target.src = '/img_not_found.png'}}/> : <p>NO POSTER</p>}
                <div>
                    <h2>{episode.primaryTitle} ({episode.startYear})</h2>
                    <h3>Air time: {episode.runtimeMinutes} mins </h3>
                    <p>{episode.plot}</p>
                </div>
            </div>
        </Link>
    );
}

export function EpisodeOverview() {
    const [episodes,    setEpisodes]    = useState([]);
    const {tconst}                      = useParams();
    const [searchParams]                = useSearchParams();
    const query                         = searchParams.toString();


    useEffect(() => {
        async function load() {
            const res = await fetch(`${URL}/api/titles/${tconst}/episodes?${query}`);

            if(!res.ok) {
                return;
            }

            const data = await res.json()
            setEpisodes(data.items);
        }
        load();
    }, [tconst, query]);

    return (
        <div>
            {episodes.map((e) => <Episode episode={e}/>)}
        </div>
    )
}

function Season({season}) {
    const urlSplit  = season.url.split('/');
    const query     = urlSplit.pop();
    const tconst    = urlSplit.pop();


    return(
        <div>    
            <Link to={`/titles/${tconst}/${query}`}>
                <Card header={`Season ${season.seasonNumber}`} extra={`No. of episodes: ${season.episodeCount}`} id={tconst}/>
            </Link>
        </div>
    );

}

// For TV-series (Overview)
function Seasons({title}) {
    // Episode img (if no img, use title img)
    const [titleSeasons, setTitleSeasons] = useState([]);
    
    useEffect(() => {
        async function load () {
            try {
                const res = await fetch(`${URL}${title.url}/seasons`);

                if (!res.ok) {
                    return;
                }
                
                const data = await res.json();
                setTitleSeasons(data.items);
            } catch (error) {
                console.error(error);
                alert('Cannot reach server');
            }

        }
        load()

    }, [title.url]);

    return (
        <div>
            {title.titleType === 'tvSeries' ?
                <div>
                    <div>SEASONS</div>
                    <div className='cast'>{titleSeasons.map((t) => <Season season={t}/>)}</div>
                </div> : null}
        </div>
    );
}

function SimilarTitle({title}) {
    const [titleDetails, setTitleDetails] = useState(null);
    const urlSplit = title.url.split('/');
    const tconst = urlSplit.pop();

    useEffect(() => {
        async function load() {
            const res = await fetch(`${URL}/api/titles/${tconst}`);

            if(!res.ok) {
                return;
            }

            const data = await res.json();
            setTitleDetails({posterUrl: data.posterUrl, startYear: data.startYear});
        } load();
    }, [tconst]);

    if (!titleDetails) return null;
    return(
        <Link to={`/titles/${tconst}`}>
            <div>
                <Card img_src={titleDetails.posterUrl} header={title.primaryTitle + ' ' + titleDetails.startYear} extra={`Common Genres ${title.commonGenres.join(', ')}`} footnote={`Similarity Score ${title.similarityScore}`} id={tconst}/>
            </div>
        </Link>
    );
}

function SimilarTitles({title}) {
    const [similarTitles, setSimilarTitles] = useState([]);

    useEffect(() => {
        async function load_similar() {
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
        load_similar();
    }, [title.url]);

    return (
        <div>
            {similarTitles.length > 0 ?
                <div>
                    <div>
                        SIMILAR
                    </div>
                    <div className='cast'>
                        {similarTitles.map((s) => <SimilarTitle title={s}/>)}
                    </div> 
                </div>
                : null }
        </div>
    );
}


/*              Browsing             */

// Specific title card
function Title({title}) {
    const titleUrlSplit = title.url.split('/');
    const tconst = titleUrlSplit.pop();
    let years = `${title.startYear}`;

    if (title.endYear !== null) {
        years = `${title.startYear} - ${title.endYear}`;
    }
    return (
        <div>
            <Link to={`/titles/${tconst}`}>
                <Card img_src={title.posterUrl} header={title.primaryTitle} extra={years} footnote={title.titleType} id={tconst}/>
            </Link>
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
                const res = await fetch(`${URL}/api/titles?limit=20&offset=${counter * 20}&excludeType=tvEpisode`);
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
                <div className='cast'>{titles.map((t) => <Title key={t.url} title={t}/>)}</div> : <p>Loading</p>}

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