import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { useEffect, useState } from 'react';
import { Box, TextField } from '@mui/material';

import '../css/Titles.css'
import Card  from './Card';
import { Link } from 'react-router';

const URL_api = 'http://localhost:3000/api/'

function SearchResultTitle ({result}) {
    const urlSplit = result.url.split('/');
    const tconst = urlSplit.pop();

    return (
        <Link to={`/titles/${tconst}`}>
            <Card header={result.primaryTitle} extra={result.startYear}/>
        </Link>
    )
}

function SimpleSearch({searchedQuery}) {
    const [searchResult,    setSearchResults] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(`${URL_api}titles?text=${searchedQuery}`);
                console.log(`${URL_api}/titles?text=${searchedQuery}`);
                if(!res.ok) throw new Error('Error: ' + res.status);

                const data = await res.json();
                console.log(data.items);
                setSearchResults(data.items);
            } catch (error) {
                console.error('ERROR: ' + error.message)
                return [];
            }
        } load();
    }, [searchedQuery]);

    return (
        <div className='cast'>
            {searchResult.map((r) => <SearchResultTitle result={r}/>)}
        </div>
    )
}


function Search() {
    const [searchType, setSearchType] = useState('');
    const [searchedQuery, setSearchedQuery] = useState('');
    const [searchInput,     setSearchInput] = useState('');

    const handleChange = (event) => {
        setSearchType(event.target.value);
    }

    const handleInputChange = (event) => {
        setSearchInput(event.target.value);
    }

    function search(formData) {
        const query = formData.get('query');
        setSearchedQuery(query);

        console.log(query)
    }
    return(
        <div className='cast'>
            <FormControl variant='outlined' sx={{m:1, minWidth: 250}}>
                <InputLabel id='search-type-input'>Search Type</InputLabel>
                <Select
                    onChange={handleChange}
                    value={searchType}
                    label='Search Type'
                >
                    <MenuItem value={10}>Simple Search</MenuItem>
                    <MenuItem value={20}>Structured String Search</MenuItem>
                    <MenuItem value={30}>Name Search</MenuItem>
                    <MenuItem value={40}>Actor Search</MenuItem>
                    <MenuItem value={50}>Exact-match querying</MenuItem>
                    <MenuItem value={60}>Best-match querying</MenuItem>
                    <MenuItem value={70}>Word-to-words querying</MenuItem>
                    <MenuItem value={80}>Weighted querying</MenuItem>

                </Select>
            </FormControl>

            <Box component='form' action={search} sx={{m:1, minWidth: 500}}>
                <TextField name='query' label='Search' onChange={handleInputChange} value={searchInput} fullWidth/>
                <button type='submit' variant='contained'>Search</button>
            </Box>


            {searchType === 10 && searchedQuery && <SimpleSearch searchedQuery={searchedQuery} />}
        </div>
    );
}

export default Search