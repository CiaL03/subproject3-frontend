import { useEffect, useState } from "react";
import { load } from "../api/fetch";
import Pagination from "../components/Pagination";
import Card from "../components/Card";
import { Button, Stack } from "react-bootstrap";
import { useNavigate } from "react-router";

import LimitDropdown from "../components/Limitdropdown";
import BackButton from "../components/BackButton";

export function Person( {person} ){
    const navigate           = useNavigate();
    const personUrlSplit     = person.url.split('/');
    const nconst             = personUrlSplit.pop();
    let   years              = ``;

    if (person.birthYear || person.deathYear) {
        years = `${person.birthYear ?? '?'} - ${person.deathYear ?? ''}`;
    }

    return (
        <Button onClick={() => navigate('/persons/' + nconst)} style={{ padding: "0", border: "none"}}>
            <i><Card header={person.primaryName} extra={years} id={nconst} type={'person'}/></i>
        </Button>
    )
}

function BrowsePersons() {
    const [counter,          setCounter] = useState(0);
    const [total,            setTotal]   = useState(0);
    const [limit,            setLimit]   = useState(20);
    const [persons,          setPersons]  = useState([]);

    useEffect(() => {
        async function loadPersons() {
            const data = await load(`/api/persons?limit=${limit}&offset=${counter * limit}`);

            setTotal(data.total);
            setPersons(data.items);

        } loadPersons();
    }, [counter, limit]);

    function handleLimit(newLimit) {
        setLimit(newLimit);
        setCounter(0);
    }

    return (
        <Stack gap={3}>
            
            <h3 className="d-flex justify-content-center">BROWSE PERSONS</h3>
            <Stack direction="horizontal" className="d-flex justify-content-between">
                <BackButton />
                <LimitDropdown limit={limit} onChange={handleLimit}/>
            </Stack>
            {persons.length > 0 ? <div className='cast d-flex flex-wrap justify-content-center'>{persons.map((p) => <Person key={p.url} person={p}/>)}</div> : <p>Loading</p>}
            {total > limit && <Pagination counter={counter} setCounter={setCounter} total={total} limit={limit}/>}
        </Stack>
    )
}

export default BrowsePersons;