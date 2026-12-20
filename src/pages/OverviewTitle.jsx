import { use, useEffect, useState } from "react";
import { useParams } from "react-router";
import { Stack } from "react-bootstrap";

import { load } from '../api/fetch'

import BackButton from "../components/BackButton";
import OverallRating from "../components/OverallRating";
import UserRating from "../components/userRating";
import { BookmarkButton } from '../components/Buttons.jsx';
import "bootstrap/dist/css/bootstrap.min.css";


function OverviewTitle() {
    const [titleDetails,        setTitleDetails]    = useState(null);
    const [userRating,          setUserRating]      = useState(5);
    const {tconst}                                  = useParams();

    useEffect(() => {
        async function loadTitleDetails () {
            const data = await load('/api/titles/' + tconst, {});
            setTitleDetails(data);
            console.log(data)
        } loadTitleDetails()
    }, [tconst]);
    
    if(titleDetails === null) return <p>Loading...</p>
    return (
        <Stack>
            <h3 className="d-flex justify-content-center">{titleDetails.primaryTitle !== titleDetails.originalTitle ? titleDetails.originalTitle + ' (' + titleDetails.primaryTitle + ') ' : titleDetails.primaryTitle}</h3>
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
                        <UserRating value={userRating} onChange={setUserRating}/>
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