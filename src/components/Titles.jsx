// Imported from react
import { useState, useEffect } from 'react'
import CircularProgress from '@mui/joy/CircularProgress';
import Tooltip from '@mui/joy/Tooltip';
import { Rating, IconButton } from '@mui/material';
import { Close } from '@mui/icons-material';
import { BookmarkButton } from './Buttons.jsx';
import Card from './Card.jsx';

const URL = 'http://localhost:3000'




/*          Title page           */
export function TitleOverview({title}) {
    // Name (release_date - end_date)
    // Rating (num_votes)
    // BUTTONS: Bookmark_title + Rate_title
    // Plot
    // Awards & nominations (if any)
    const [testTitle, setTestTitle] = useState({});
    const [rateButton, setRateButton] = useState(false)

    async function load() {
        const res = await fetch(`${URL}/api/titles/tt5343512`, {
                headers:  {'Content-Type': 'application/json'},
        })

        if (!res.ok){
            return;
        }
        const data = await res.json()
        console.log(data)
        setTestTitle(data);

    }
    
    function handleRate() {
        setRateButton(true);
    }

    return (
        <div>
            <button onClick={load}>LOAD</button>
            {/* <img src={title.poster_url}></img> */}
            <p>{testTitle.primaryTitle}</p>
            <p>Rating {testTitle.rating.average}</p>
            <Tooltip title={`${testTitle.rating.votes} votes`}>
                <CircularProgress size='lg' determinate value={testTitle.rating.average * 10}>
                    {testTitle.rating.average * 10}%
                </CircularProgress>
            </Tooltip>

            <BookmarkButton/>
            {rateButton ? 
            <div> 
                <Rating name='title-rating' defaultValue={5} max={10} size='large' precision={0.5}/> 
                <IconButton aria-label="close" onClick={() => setRateButton(false)}>
                    <Close/>
                </IconButton>
            </div>  :
                <Rating onClick={handleRate} name='title-rating' max={1} size='large'/>}
            
            <p>{testTitle.plot}</p>
            <p>
                
                
                Plot
                Awards + nominations
            </p>

            <p>CAST</p>
            <Cast/>
            <p>SEASON OVERVIEW</p>
            <SeasonOverview/>
            <p>SIMILAR</p>
            <Similar/>
        </div>
    );
}

// Cast for titles
function Cast({title}) {
    // Person img
    // Name
    // Role in title

    return (
        <div>
            <Card/>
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

function Similar({title}) {

    return (
        <div>
            <Card/>
        </div>
    );
}


/*              Browsing             */

// Specific title card
function Title({title}) {
    // Name
    // Release_date (+ end_date if !null)

    return (
        <div>
            <Card/>
        </div>
    );
}

// List of titles
function Titles() {

    return(
        <div>
            <Title/>
        </div>
    );
}

export default Titles