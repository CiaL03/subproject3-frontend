// Imported from react
import { useState, useEffect } from 'react'
import CircularProgress from '@mui/joy/CircularProgress';
import Tooltip from '@mui/joy/Tooltip';
import { Rating, IconButton } from '@mui/material';
import { Close } from '@mui/icons-material';
import { BookmarkButton } from './Buttons.jsx';
import Card from './Card.jsx';
import '../css/Titles.css'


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
            <p>SIMILAR</p>
            <Similar/> */}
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