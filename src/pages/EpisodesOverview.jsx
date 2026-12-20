import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router';
import { Stack } from 'react-bootstrap';

import { load } from '../api/fetch';

import Card from '../components/Card';
import BackButton from '../components/BackButton';

function Episode({episode}) {
    const urlSplit = episode.url.split('/');
    const tconst = urlSplit.pop();
    return (
        <Link to={`/titles/${tconst}`} className='text-decoration-none'>
            <Card 
                img_src={episode.posterUrl}   
                header={`${episode.primaryTitle} (${episode.startYear ?? ''})`}
                extra={episode.runtimeMinutes && `Air time: ${episode.runtimeMinutes} mins`}
                footnote={episode.plot}
                id={tconst}
            />
        </Link>
    );
}

function EpisodeOverview() {
    const [episodes,    setEpisodes]    = useState([]);
    const {tconst}                      = useParams();
    const [searchParams]                = useSearchParams();
    const query                         = searchParams.toString();


    useEffect(() => {
        async function load_episodes() {
            const data = await load('/api/titles/' + tconst + '/episodes?' + query + '&limit=100');

            if(!data) return;

            setEpisodes(data.items);
        }
        load_episodes();
    }, [tconst, query]);

    return (
       <Stack>
        <h3 className='d-flex justify-content-center'>SEASON {searchParams.get('season')}</h3>
        <div><BackButton /></div>
        <div className='cast d-flex flex-wrap justify-content-center'>
            {episodes.map((e) => <Episode key={e.url} episode={e}/>)}
        </div>

       </Stack>
    )
}

export default EpisodeOverview;