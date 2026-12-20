import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Button, Stack } from "react-bootstrap";

import { load } from "../api/fetch";

import Pagination from "../components/Pagination";
import Card from "../components/Card";
import LimitDropdown from "../components/Limitdropdown";
import BackButton from "../components/BackButton";
import Sorter from "../components/Sorter";
import Orderer from "../components/Orderer";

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
            <i><Card header={person.primaryName} extra={years} id={nconst} type={'persons'}/></i>
        </Button>
    )
}

function BrowsePersons() {
    const [counter,          setCounter] = useState(0);
    const [total,            setTotal]   = useState(0);
    const [limit,            setLimit]   = useState(20);
    const [persons,          setPersons] = useState([]);
    const [sort,             setSort]    = useState('name');
    const [order,            setOrder]   = useState('asc');


    useEffect(() => {
        async function loadPersons() {
            const data = await load(`/api/persons?limit=${limit}&offset=${counter * limit}&sort=${sort}&order=${order}`);
            if(!data) return;
            setTotal(data.total);
            setPersons(data.items);

        } loadPersons();
    }, [counter, limit, sort, order]);

    function handleLimit(newLimit) {
        setLimit(newLimit);
        setCounter(0);
    }

    function handleSort(newSort){
        setSort(newSort);
        setCounter(0);

    }

    function handleOrder(newOrder) {
        setOrder(newOrder);
        setCounter(0);
    }

    return (
        <Stack gap={3}>
            
            <h3 className="d-flex justify-content-center">BROWSE PERSONS</h3>
            <Stack direction="horizontal" className="d-flex justify-content-between">
                <BackButton />
                <Stack gap={3} direction="horizontal" className="d-flex justify-content-end">
                    <Sorter sort={sort} onChange={handleSort} type={'persons'}/>
                    <Orderer order={order} onChange={handleOrder}/>            
                    <LimitDropdown limit={limit} onChange={handleLimit}/>    
                </Stack>
            </Stack>
            {persons.length > 0 ? <div className='cast d-flex flex-wrap justify-content-center'>{persons.map((p) => <Person key={p.url} person={p}/>)}</div> : <p>Loading</p>}
            {total > limit && <Pagination counter={counter} setCounter={setCounter} total={total} limit={limit}/>}
        </Stack>
    )
}

export default BrowsePersons;