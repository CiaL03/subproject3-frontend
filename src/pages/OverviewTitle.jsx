import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Stack } from "react-bootstrap";

import { load } from '../api/fetch'

import BackButton from "../components/BackButton";
import OverallRating from "../components/OverallRating";
import UserRating from "../components/userRating";
import { BookmarkButton } from '../components/Buttons.jsx';
import { deleteSomething } from "../api/fetch";

import {createRating} from '../api/put.js'

function OverviewTitle({user}) {
    const [titleDetails,        setTitleDetails]    = useState(null);
    const [userRating,          setUserRating]      = useState(0);
    const {tconst}                                  = useParams();

    useEffect(() => {
        async function loadTitleDetails () {
            const data = await load('/api/titles/' + tconst, {});
            setTitleDetails(data);
            console.log(data)
        } loadTitleDetails()
    }, [tconst]);
    
    if(!titleDetails) return <p>Loading...</p>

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
    return (
        <Stack>
            <h3 className="d-flex justify-content-center">{titleDetails.originalTitle && titleDetails.primaryTitle !== titleDetails.originalTitle ? titleDetails.originalTitle + ' (' + titleDetails.primaryTitle + ') ' : titleDetails.primaryTitle}</h3>
            <div><BackButton/></div>
            <Stack direction="horizontal" gap={3}>

                <img src={titleDetails.posterUrl} id={tconst}/>
                <Stack gap={2}>
                    <div style={{ height: '25px'}} />
                    <Stack gap={3} direction="horizontal" className="justify-content-start">
                        {titleDetails.rating !== null ? 
                            <OverallRating votes={titleDetails.rating.votes} average={titleDetails.rating.average}/>:
                            <p>NO RATING</p>
                        }
                        <BookmarkButton />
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
            
        </Stack>
    );
}

export default OverviewTitle