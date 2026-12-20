import { useEffect, useState } from "react";
import { load } from "../api/fetch";
import Pagination from "../components/Pagination";
import Card from "../components/Card";
import { Button, Stack } from "react-bootstrap";
import { useNavigate } from "react-router";

import LimitDropdown from "../components/Limitdropdown";
import BackButton from "../components/BackButton";

export function Title( {title} ){
    const navigate          = useNavigate();
    const titleUrlSplit     = title.url.split('/');
    const tconst            = titleUrlSplit.pop();
    let   years             = `${title.startYear}`;

    if (title.endYear) {
        years = `${title.startYear} - ${title.endYear}`;
    }

    return (
        <Button onClick={() => navigate('/titles/' + tconst)} style={{ padding: "0", border: "none"}}>
            <i><Card img_src={title.posterUrl} header={title.primaryTitle} extra={years} footnote={title.titleType} id={tconst}/></i>
        </Button>
    )
}

function BrowseTitles() {
    const [counter,         setCounter] = useState(0);
    const [total,           setTotal]   = useState(0);
    const [limit,           setLimit]   = useState(20);
    const [titles,          setTitles]  = useState([]);

    useEffect(() => {
        async function loadTitles() {
            const data = await load(`/api/titles?limit=${limit}&offset=${counter * limit}&excludeType=tvEpisode`);

            setTotal(data.total);
            setTitles(data.items);
        } loadTitles();
    }, [counter, limit]);

    function handleLimit(newLimit) {
        setLimit(newLimit);
        setCounter(0);
    }

    return (
        <Stack gap={3}>
            
            <h3 className="d-flex justify-content-center">BROWSE TITLES</h3>
            <Stack direction="horizontal" className="d-flex justify-content-between">
                <BackButton />
                <LimitDropdown limit={limit} onChange={handleLimit}/>
            </Stack>
            {titles.length > 0 ? <div className='cast d-flex flex-wrap justify-content-center'>{titles.map((t) => <Title key={t.url} title={t}/>)}</div> : <p>Loading</p>}
            {total > limit && <Pagination counter={counter} setCounter={setCounter} total={total} limit={limit}/>}
        </Stack>
    )
}

export default BrowseTitles;