import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { useEffect, useState } from 'react';
import { Box, TextField } from '@mui/material';

import '../css/Titles.css'

import { Title } from './Titles';
import Pagination from './Pagination';
import { Person, PersonWords } from './Persons';

const URL_api = 'http://localhost:3000/api/'



function SimpleSearch({searchedQuery, counter, setCounter}) {
    const [searchResult,    setSearchResults] = useState([]);
    const [total,   setTotal]   = useState(0);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(`${URL_api}titles?text=${searchedQuery}&limit=20&offset=${counter * 20}`, { credentials: 'include'});
                if(!res.ok) throw new Error('Error: ' + res.status);

                const data = await res.json();
                setTotal(data.total);
                setSearchResults(data.items);
            } catch (error) {
                console.error('ERROR: ' + error.message)
                return [];
            }
        } load();

    }, [searchedQuery, counter]);

    return (
        <div className='cast'>
            {searchResult.map((r) => <Title key={r.url} title={r}/>)}
            {total > 20 && <Pagination counter={counter} setCounter={setCounter} total={total}/>}    
        </div>
    )
}

function StructuredStringSearch ({searchedQuery, counter, setCounter}) {
    const [searchResult,    setSearchResults] = useState([]);
    const [total,   setTotal]   = useState(0);

    useEffect(() => {
        async function load() {
            try {
                const searchFilter = `plot=${searchedQuery.plot}&character=${searchedQuery.character}&person=${searchedQuery.person}`;
                const res = await fetch(`${URL_api}titles?title=${searchedQuery.title}&${searchFilter}&limit=20&offset=${counter * 20}`,
                            { credentials: 'include'}
                );
                if(!res.ok) throw new Error('Error: ' + res.status);

                const data = await res.json();
                setSearchResults(data.items);
                setTotal(data.total);
            } catch (error) {
                console.error('ERROR: ' + error.message)
                return [];
            }
        } load();

    }, [searchedQuery, counter]);

    return (
        <div className='cast'>
            {searchResult.map((r) => <Title key={r.url} title={r}/>)}
            {total > 20 && <Pagination counter={counter} setCounter={setCounter} total={total}/>}
        
        </div>
    )
}


function KeyWordSearch ({searchedQuery, match, counter, setCounter}) {
    const [searchResult,    setSearchResults] = useState([]);
    const [total,   setTotal]   = useState(0);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(`${URL_api}titles?keywords=${searchedQuery}&match=${match}&limit=20&offset=${counter * 20}`, { credentials: 'include'});
                if(!res.ok) throw new Error('Error: ' + res.status);

                const data = await res.json();
                setSearchResults(data.items);
                setTotal(data.total);
            } catch (error) {
                console.error('ERROR: ' + error.message)
                return [];
            }
        } load();

    }, [searchedQuery, match, counter]);

    return (
        <div className='cast'>
            {searchResult.map((r) => <Title key={r.url} title={r}/>)}
            {total > 20 && <Pagination counter={counter} setCounter={setCounter} total={total}/>}
        </div>
    )
}

function ActorSearch ({searchedQuery, match, counter, setCounter}) {
    const [searchResult,    setSearchResults] = useState([]);
    const [total,   setTotal]   = useState(0);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(`${URL_api}persons?name=${searchedQuery}${match ? '&actorsOnly=true' : ''}&limit=20&offset=${counter * 20}`, { credentials: 'include'});
                if(!res.ok) throw new Error('Error: ' + res.status);

                const data = await res.json();
                setSearchResults(data.items);
                setTotal(data.total);
            } catch (error) {
                console.error('ERROR: ' + error.message)
                return [];
            }
        } load();

    }, [searchedQuery, match, counter]);

    return (
        <div className='cast'>
            {searchResult.map((r) => <Person key={r.url} person={r}/>)}
            {total > 20 && <Pagination counter={counter} setCounter={setCounter} total={total}/>}

        </div>
    )
}


function WordToWordSearch ({searchedQuery}) {
    const [searchResult,    setSearchResults] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(`${URL_api}related-words?words=${searchedQuery}`, { credentials: 'include'});
                if(!res.ok) throw new Error('Error: ' + res.status);

                const data = await res.json();
                setSearchResults(data.items);
            } catch (error) {
                console.error('ERROR: ' + error.message)
                return [];
            }
        } load();

    }, [searchedQuery]);

    return (
        <div className='cast'>
            {searchResult.map((r) => <PersonWords key={r.word} freqWord={r}/>)}

        </div>
    )
}



function Search() {
    const [searchType, setSearchType] = useState('');
    const [searchedQuery, setSearchedQuery] = useState('');
    const [searchInput,     setSearchInput] = useState('');

    const [strcturedSearch, setStructuredSearch] = useState({title:'', person:'', character:'', plot:''});
    const [structuredQuery, setStructuredQuery]  = useState(null);   

    const [counter, setCounter] = useState(0);

    const noneFilled = !strcturedSearch.title && !strcturedSearch.person && !strcturedSearch.character && !strcturedSearch.plot

    const handleChange = (event) => {
        setSearchType(event.target.value);
        setCounter(0);

    }

    const handleInputChange = (event) => {
        setSearchInput(event.target.value);
    }

    function search(formData) {
        const query = formData.get('query');
        setSearchedQuery(query);
        setCounter(0);

    }

    function searchStructured() {
        setStructuredQuery(strcturedSearch);
        setCounter(0);

    }

    return(
        <div>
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

                {searchType === 20 ? 

                    <Box component='form' action={searchStructured} className='cast'>
                        <TextField required={noneFilled} name='query' label='Title' onChange={(e) => setStructuredSearch({...strcturedSearch, title: e.target.value})} value={strcturedSearch.title} />
                        <TextField required={noneFilled} name='query' label='Plot' onChange={(e) => setStructuredSearch({...strcturedSearch, plot: e.target.value})} value={strcturedSearch.plot} />
                        <TextField required={noneFilled} name='query' label='Character' onChange={(e) => setStructuredSearch({...strcturedSearch, character: e.target.value})} value={strcturedSearch.character} />
                        <TextField required={noneFilled} name='query' label='Person' onChange={(e) => setStructuredSearch({...strcturedSearch, person: e.target.value})} value={strcturedSearch.person} />
                        <button type='submit' variant='contained'>Search</button>
                    </Box> 
                    
                    :   
                    
                    <Box component='form' action={search} sx={{m:1, minWidth: 500}}>
                        <TextField name='query' label='Search' onChange={handleInputChange} value={searchInput} fullWidth/>
                        <button type='submit' variant='contained'>Search</button>
                    </Box>
                }            


                {searchType === 10 && searchedQuery   && <SimpleSearch searchedQuery={searchedQuery} counter={counter} setCounter={setCounter} />}

                {searchType === 20 && structuredQuery && <StructuredStringSearch searchedQuery={structuredQuery} counter={counter} setCounter={setCounter}/>}

                {searchType === 30 && searchedQuery   && <ActorSearch searchedQuery={searchedQuery} match={''} counter={counter} setCounter={setCounter}/>}

                {searchType === 40 && searchedQuery   && <ActorSearch searchedQuery={searchedQuery} match={'true'} counter={counter} setCounter={setCounter}/>}

                {searchType === 50 && searchedQuery   && <KeyWordSearch searchedQuery={searchedQuery.split(' ').join(',')} match={'all'} counter={counter} setCounter={setCounter}/>}

                {searchType === 60 && searchedQuery   && <KeyWordSearch searchedQuery={searchedQuery.split(' ').join(',')} match={'any'} counter={counter} setCounter={setCounter}/>}

                {searchType === 70 && searchedQuery   && <WordToWordSearch searchedQuery={searchedQuery.split(' ').join(',')} />}

                {searchType === 80 && searchedQuery   && <KeyWordSearch searchedQuery={searchedQuery.split(' ').join(',')} match={'weighted'} counter={counter} setCounter={setCounter}/>}

                
            </div>
            
            
        </div>
    );
}

export default Search