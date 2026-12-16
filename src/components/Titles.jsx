// Imported from react
import { useState, useEffect } from 'react'

import Card from './Card.jsx';

function Images() {

}

/*          Title page           */
export function TitleOverview({title}) {
    // Name (release_date - end_date)
    // Rating (num_votes)
    // BUTTONS: Bookmark_title + Rate_title
    // Plot
    // Awards & nominations (if any)

    return (
        <div>
            <img></img>
            <p>
                Name
                Rating
                BUTTONS: Bookmark + rate
                Plot
                Awards + nominations
            </p>
            <Cast/>
            <SeasonOverview/>
            <Similar/>
        </div>
    );
}

// Cast for titles
export function Cast({title}) {
    // Person img
    // Name
    // Role in title

    return (
        <div>
            {/* <Card/> */}
            <p>Hello</p>
        </div>
    );
}

// For TV-series (Overview)
export function SeasonOverview({title}) {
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

export function SimilarTitles({title}) {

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
export function Titles() {

    return(
        <div>
            {/* <Title/> */}
            <p>Hello from Titles.jsx</p>
        </div>
    );
}

export default Titles