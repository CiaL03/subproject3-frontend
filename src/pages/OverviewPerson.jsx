import { useEffect, useState } from "react";
import { load, deleteSomething } from "../api/fetch";
import Pagination from "../components/Pagination";
import Card, { Poster } from "../components/Card";
import { Button, Stack, Image, Badge } from "react-bootstrap";
import { useNavigate, useParams } from "react-router";

import LimitDropdown from "../components/Limitdropdown";
import BackButton from "../components/BackButton";

import { getPersonImg } from "../api/tmdb";
import OverallRating from "../components/OverallRating";

import ScrollableRow from "../components/ScrollableRow";
import { BookmarkButton } from '../components/Buttons.jsx';


import {createBookmark} from '../api/put.js'


function PersonWord({freqWord}) {
    return(
        <Badge>{freqWord.word} ({freqWord.frequency})</Badge>
    );
}

export function PersonWords({person}) {
    const [ personWords, setPersonWords] = useState([]);

    useEffect(() => {
        async function loadWords() {
            const data = await load(person.url + '/words');

            setPersonWords(data.items);
        }loadWords();
    }, [person.url]);

    return(
        <div>
            {personWords.length > 0 ?
                <div>
                    <h6>PERSON WORDS</h6>
                    <Stack direction="horizontal" gap={2} className="flex-wrap">
                        {personWords.map((p) => <PersonWord key={p.word} freqWord={p} />)}
                    </Stack>
                </div>
                : null }
        </div>
    );
}

function Images({nconst}) {
    const [images,  setImages] = useState([]);

    
    useEffect(() => {
        async function loadImages() {
            const data = await getPersonImg(nconst);
            setImages(data);
        }
        loadImages();
    }, [nconst]);

    const items = images.map((i) => ({ url: `https://image.tmdb.org/t/p/w185${i.file_path}`, link: '/persons/' + nconst}))

    return (
        <div>
            {images.length > 0 ? 
                <Stack>
                    <h3 className="d-flex justify-content-center">IMAGES</h3>
                    <ScrollableRow items={items} card={(i) => <Image src={i.url}/>}/>
                </Stack>
                : null} 
        </div>
    );

}

function getRole(role) {
    return role.characters.length > 0 ? role.characters.join(', ') : (role.job ?? role.category);
}

export function Credits({person}) {
    const [ titles, setTitle ] = useState([]);
    let passedUrl = [];
    let combinedTitles = [];

    useEffect(() => {
        async function loadCredits() {
            const data = await load(person.url + 'titles?limit=100');
            setTitle(data.items);
        }
        loadCredits();
    },
    [person.url]);

    for (const t of titles) {
        if (passedUrl.includes(t.url)) {
            continue;
        }
        passedUrl.push(t.url);

        const filteredUrl = titles.filter((i) => i.url === t.url);
        combinedTitles.push({url: t.url, primaryTitle: t.primaryTitle, role: filteredUrl.map(getRole).join(', ')});
    }
    
    return (
        <div>
            {titles.length > 0 ?
                <Stack>
                    <h3 className='d-flex justify-content-center'>CREDITS</h3>
        
                    <ScrollableRow items={combinedTitles} cardType={'titles'}/>
                </Stack>
                : null }
        </div>
    );
}


function OverviewPerson({user}) {
    const [personDetails,       setPersonDetails]    = useState(null);
    const [isBookmarked,        setIsBookmarked]    = useState(false);
    const {nconst}                                  = useParams();

    useEffect(() => {
        async function loadUserData() {
            const bookmarks = await load(user.url + '/bookmarks/persons?limit=100', {credentials: 'include'});
            if (bookmarks) setIsBookmarked(bookmarks.items.map((b) => b.person).includes('/api/persons/' + nconst));
        }
        if (user) loadUserData();
        async function loadPersonDetails () {
            const data = await load('/api/persons/' + nconst, {});
            setPersonDetails(data);
        } loadPersonDetails()
    }, [user, nconst]);
    
    

    async function logBookmark(saved) {
        if(saved) {
            const status = await createBookmark(user.url + '/bookmarks/persons/' + nconst, {
            method:      'PUT',
            credentials: 'include',
            headers:     { 'Content-Type': 'application/json' }
            });
            if(status) setIsBookmarked(true);
        } else {
            const deleted = await deleteSomething(user.url + '/bookmarks/persons/' + nconst);
            if (deleted) setIsBookmarked(false);

        }

    } 
    if(!personDetails) return <p>Loading...</p>
    let   years              = ``;

    if (personDetails.birthYear || personDetails.deathYear) {
        years = `${personDetails.birthYear ?? '?'} - ${personDetails.deathYear ?? ''}`;
    }
    return (
        <Stack>
            <h3 className="d-flex justify-content-center">{personDetails.primaryName} {years}</h3>
            <div><BackButton/></div>
            <Stack direction="horizontal" gap={3}>

                <Poster key={personDetails.url} id={nconst} type={'persons'} alt={personDetails.primaryName}/>
                <Stack gap={2}>
                    <div style={{ height: '25px'}} />
                    <Stack gap={3} direction="horizontal" className="justify-content-start">
                        {personDetails.avgNameRating !== null ? 
                            <OverallRating average={Math.round(personDetails.avgNameRating * 10) / 10}/>:
                            <p>NO RATING</p>
                        }
                        {user && <BookmarkButton value={isBookmarked} handleClick={logBookmark}/>}
                    </Stack>
                    <div style={{ height: '25px'}} />

                    <h6>PROFESSIONS</h6>
                    {personDetails.professions.length > 0 ? personDetails.professions.join(', '): 'none'}

                    <div style={{ height: '25px'}} />
                    <PersonWords person={personDetails} />   
                </Stack>
            </Stack>
            
            {/* <KnownFor person={personDetails} /> */}
            <Images nconst={nconst} />
             <Credits person={personDetails} />
            {/*<CoPlayers person={personDetails} /> */}
        </Stack>
    );
}

export default OverviewPerson