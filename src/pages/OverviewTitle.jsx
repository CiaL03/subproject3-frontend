import { useEffect, useState } from "react";
import {useParams } from "react-router";
import { Stack } from "react-bootstrap";

import { load, deleteSomething } from '../api/fetch'

import BackButton from "../components/BackButton";
import OverallRating from "../components/OverallRating";
import UserRating from "../components/userRating";
import { BookmarkButton } from '../components/Buttons.jsx';

import ScrollableRow from "../components/ScrollableRow.jsx";
import Card, {Poster} from "../components/Card.jsx";

import {createRating, createBookmark} from '../api/put.js'



function PopularActor({actor}) {
    const urlSplit = actor.url.split('/');
    const nconst = urlSplit.pop();
    return (
        <Card header={actor.name} extra={'Rating: ' + (actor.nameRating ?? 'none')} id={nconst} type={'persons'}/>
    );
}

export function PopularActors({title}) {
    const [ PopularActors, setPopularActors ] = useState([]);

    useEffect(() => {
        async function loadCoPlayers() {
            const data = await load(title.url + '/actors');
            if (!data) return;
            setPopularActors(data.items)
        }
        loadCoPlayers();
    },[title.url]);

    return (
        <div>
            {PopularActors.length > 0 ?
                <Stack>
                    <h3 className='d-flex justify-content-center'>POPULAR ACTORS</h3>
        
                    <ScrollableRow items={PopularActors} cardType={'persons'} card={(c) => <PopularActor actor={c} />}/>
                </Stack>
                : null }
        </div>
    );
}



function Season({season}) {
    const urlSplit  = season.url.split('/');
    urlSplit.pop();
    const tconst    = urlSplit.pop();


    return(
        <div>    

            <Card header={`Season ${season.seasonNumber}`} extra={`No. of episodes: ${season.episodeCount}`} id={tconst}/>

        </div>
    );

}

// For TV-series (Overview)
function Seasons({title}) {
    // Episode img (if no img, use title img)
    const [titleSeasons, setTitleSeasons] = useState([]);
    const urlSplit                        = title.url.split('/');
    const tconst                          = urlSplit.pop();
    
    useEffect(() => {
        async function load_seasons () {
            const data = await load(title.url + '/seasons?limit=100');
            if (!data) return;

            setTitleSeasons(data.items);

        } load_seasons()

    }, [title.url]);

    return (
        <div>
            {title.titleType === 'tvSeries' ?
                <Stack>
                    <div style={{ height: "25px"}}></div>
                    <h3 className='d-flex justify-content-center'>SEASONS</h3>
                    <ScrollableRow items={titleSeasons} cardType={'titles/' + tconst} card={(s) => <Season season={s}/>}/>
                </Stack> : null}
        </div>
    );
}

function SimilarTitle({title}) {
    const [titleDetails, setTitleDetails] = useState(null);
    const urlSplit = title.url.split('/');
    const tconst = urlSplit.pop();

    useEffect(() => {
        async function load_details() {
            const data = await load('/api/titles/' + tconst);
            if (!data) return;

            setTitleDetails({posterUrl: data.posterUrl, startYear: data.startYear});
        } load_details();
    }, [tconst]);

    if (!titleDetails) return null;
    return(
        <Card 
            img_src={titleDetails.posterUrl} 
            header={title.primaryTitle + ' ' + titleDetails.startYear} 
            extra={`${title.commonGenres.join(', ')}`} 
            footnote={`Similarity Score ${title.similarityScore}`} 
            id={tconst}/>

    );
}

function SimilarTitles({title}) {
    const [similarTitles, setSimilarTitles] = useState([]);

    useEffect(() => {
        async function load_similar() {
            const data = await load(title.url + '/similar');

            if(!data) return;

            setSimilarTitles(data.items);
        }
        load_similar();
    }, [title.url]);

    return (
        <div>
            {similarTitles.length > 0 ?
                <Stack>
                    <h3 className='d-flex justify-content-center'>SIMILAR</h3>
                    <ScrollableRow items={similarTitles} cardType={'titles'} card={(s) => <SimilarTitle title={s}/>}/>
                </Stack>
                : null }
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
    
    console.log(combinedPeople);
    return(
        <Stack>
            <h3 className='d-flex justify-content-center'>CAST</h3>
        
            <ScrollableRow items={combinedPeople} cardType={'persons'}/>
        </Stack>
    );

}

function OverviewTitle({user}) {
    const [titleDetails,        setTitleDetails]    = useState(null);
    const [userRating,          setUserRating]      = useState(0);
    const [isBookmarked,        setIsBookmarked]    = useState(false);
    const {tconst}                                  = useParams();

    useEffect(() => {
        async function loadUserData() {
            const bookmarks = await load(user.url + '/bookmarks/titles?limit=100', {credentials: 'include'});
            if (bookmarks) setIsBookmarked(bookmarks.items.map((b) => b.title).includes('/api/titles/' + tconst));

            const rating = await load(user.url + '/ratings/' + tconst, {credentials: 'include'});
            setUserRating(rating ? rating.rating: 0);
        }
        if (user) loadUserData();
        async function loadTitleDetails () {
            const data = await load('/api/titles/' + tconst, {});
            setTitleDetails(data);
            console.log(data)
        } loadTitleDetails()
    }, [user, tconst]);
    
    if(titleDetails === null) return <p>Loading...</p>
    if(!titleDetails) return <p>Title NOT found</p>

    async function logRating(value) {
        if (value === 0) {
            const deleted = await deleteSomething(user.url + '/ratings/' + tconst);
            if (deleted) setUserRating(0);
            return;
        }
        const status = await createRating(user.url + '/ratings/' + tconst, {
            method:      'PUT',
            credentials: 'include',
            headers:     { 'Content-Type': 'application/json' },
            body:        JSON.stringify({rating: value})
        });

        if(status) setUserRating(value);
    }

    async function logBookmark(saved) {
        if(saved) {
            const status = await createBookmark(user.url + '/bookmarks/titles/' + tconst, {
            method:      'PUT',
            credentials: 'include',
            headers:     { 'Content-Type': 'application/json' }
            });
            if(status) setIsBookmarked(true);
        } else {
            const deleted = await deleteSomething(user.url + '/bookmarks/titles/' + tconst);
            if (deleted) setIsBookmarked(false);

        }

    } 
    return (
        <Stack>
            <h3 className="d-flex justify-content-center">{titleDetails.originalTitle && titleDetails.primaryTitle !== titleDetails.originalTitle ? titleDetails.originalTitle + ' (' + titleDetails.primaryTitle + ') ' : titleDetails.primaryTitle}</h3>
            <div><BackButton/></div>
            <Stack direction="horizontal" gap={3}>

                <Poster key={titleDetails.url} img_src={titleDetails.posterUrl} id={tconst}/>
                <Stack gap={2}>
                    <div style={{ height: '25px'}} />
                    <Stack gap={3} direction="horizontal" className="justify-content-start">
                        {titleDetails.rating !== null ? 
                            <OverallRating votes={titleDetails.rating.votes} average={titleDetails.rating.average}/>:
                            <p>NO RATING</p>
                        }
                        {user && <BookmarkButton value={isBookmarked} handleClick={logBookmark}/>}
                        {user && <UserRating value={userRating} onChange={logRating}/>}
                    </Stack>
                    <div style={{ height: '25px'}} />

                    <h6>PLOT</h6>
                    {titleDetails.plot}

                    <div style={{ height: '25px'}} />
                    <h6>AWARDS or NOMINATION</h6>
                    {titleDetails.awards ?? 'none'}
                </Stack>
            </Stack>
            
            <Seasons title={titleDetails} />
            <Cast credit={titleDetails.credits} />
            <PopularActors title={titleDetails}/>
            <SimilarTitles title={titleDetails} />
        </Stack>
    );
}

export default OverviewTitle