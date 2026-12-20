// Imported from react
import { useState, useEffect } from 'react'

import { BookmarkButton } from './Buttons.jsx';
import Card from './Card.jsx';
import { Link, useParams, useSearchParams} from 'react-router'
import '../css/Titles.css'

import Pagination from './Pagination.jsx';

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
    


    return (
        <div>
           
            
            
            

          

            <p>CAST</p>
            <Cast credit={titleDetails.credits}/>
            
            <p>SEASON OVERVIEW</p>
            <Seasons title={titleDetails}/>
           
            
            <SimilarTitles title={titleDetails}/> 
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
            {episodes.map((e) => <Episode key={e.url} episode={e}/>)}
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
                    <div className='cast'>{titleSeasons.map((t) => <Season key={t.url} season={t}/>)}</div>
                </div> : null}
        </div>
    );
}

