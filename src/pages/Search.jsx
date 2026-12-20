import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { useEffect, useState } from 'react';
import { Box, TextField } from '@mui/material';

import '../css/Titles.css'

import { Title } from './Titles';
import Pagination from '../components/Pagination';
import { Person, PersonWords } from './Persons';
import { load } from '../api/fetch';
import LimitDropdown from '../components/Limitdropdown';





function SimpleSearch({searchedQuery, counter, setCounter}) {
    const [searchResult,    setSearchResults] = useState([]);
    const [total,           setTotal]         = useState(0);
    const [limit,           setLimit]         = useState(20);

    useEffect(() => {
        async function loadSearch() {
            const data = await load('/api/titles?text' + searchedQuery + '&limit=20&offset=' + (counter * limit), { credentials: 'include' });

            setTotal(data.total);
            setSearchResults(data.items);
        } loadSearch();

    }, [searchedQuery, counter, limit]);

    function handleLimit(newLimit) {
        setLimit(newLimit);
        setCounter(0);
    }

    return (
        <div>
            <LimitDropdown limit={limit} onChange={handleLimit}/>
            <div className='cast'>
                {searchResult.map((r) => <Title key={r.url} title={r}/>)}
                {total > 20 && <Pagination counter={counter} setCounter={setCounter} total={total}/>}    
            </div>
        </div>
    )
}