
import { useEffect, useState } from 'react';
import { Badge, Button, Stack } from 'react-bootstrap';

import '../css/Titles.css'

import { Title } from './BrowseTItles';
import Pagination from '../components/Pagination';
import { load } from '../api/fetch';
import BackButton from '../components/BackButton';
import { Form } from 'react-bootstrap';
import InputForm from '../components/InputForm';

import '../css/Buttons.css'
import { Person } from './BrowsePersons';

const limit = 20;



function SimpleSearch({searchedQuery, counter, setCounter}) {
    const [searchResult,    setSearchResults] = useState([]);
    const [total,           setTotal]         = useState(null);

    useEffect(() => {
        async function loadSearch() {
            const data = await load('/api/titles?text=' + searchedQuery + '&limit=' + limit + '&offset=' + (counter * limit), { credentials: 'include' });
            if(!data) return;
            setTotal(data.total);
            setSearchResults(data.items);
        } loadSearch();

    }, [searchedQuery, counter]);

 
    return (
        <Stack gap={3}>
            <div className='cast d-flex flex-wrap justify-content-center'>{searchResult.map((r) => <Title key={r.url} title={r}/>)}</div>
            {total === 0 && <p className='d-flex justify-content-center'>No results found</p>}
            {total > limit && <Pagination counter={counter} setCounter={setCounter} total={total} limit={limit}/>}  
        </Stack>
    )
}


function StructuredStringSearch ({searchedQuery, counter, setCounter}) {
    const [searchResult,    setSearchResults]   = useState([]);
    const [total,           setTotal]           = useState(0);

    useEffect(() => {
        async function loadTitles() {
            const searchFilter  = `plot=${searchedQuery.plot}&character=${searchedQuery.character}&person=${searchedQuery.person}&title=${searchedQuery.title}`;
            const data          = await load(`/api/titles?${searchFilter}&limit=${limit}&offset=${counter * limit}`, {credentials: 'include'});
            if(!data) return;
            setTotal(data.total);
            setSearchResults(data.items); 
        } loadTitles();

    }, [searchedQuery, counter]);

    return (
        <Stack gap={3}>
            <div className='cast d-flex flex-wrap justify-content-center'>{searchResult.map((r) => <Title key={r.url} title={r}/>)}</div>
            {total > limit && <Pagination counter={counter} setCounter={setCounter} total={total} limit={limit}/>}  
        </Stack>
    )
}

function KeyWordSearch ({searchedQuery, match, counter, setCounter}) {
    const [searchResult,    setSearchResults]   = useState([]);
    const [total,           setTotal]           = useState(0);

    useEffect(() => {
        async function loadTitles() {
            const data = await load(`/api/titles?keywords=${searchedQuery}&match=${match}&limit=${limit}&offset=${counter * limit}`, { credentials: 'include'});
            if(!data) return;
            setSearchResults(data.items);
            setTotal(data.total);

        } loadTitles();

    }, [searchedQuery, match, counter]);

    return (
        <Stack gap={3}>
            <div className='cast d-flex flex-wrap justify-content-center'>{searchResult.map((r) => <Title key={r.url} title={r}/>)}</div>
            {total > limit && <Pagination counter={counter} setCounter={setCounter} total={total} limit={limit}/>}  
        </Stack>
    )
}

function ActorSearch ({searchedQuery, match, counter, setCounter}) {
    const [searchResult,    setSearchResults]   = useState([]);
    const [total,           setTotal]           = useState(0);

    useEffect(() => {
        async function loadPersons() {
            const data = await load(`/api/persons?name=${searchedQuery}${match ? '&actorsOnly=true' : ''}&limit=${limit}&offset=${counter * limit}`, { credentials: 'include'});
            if(!data) return;
            setSearchResults(data.items);
            setTotal(data.total);
        } loadPersons() 

    }, [searchedQuery, match, counter]);

    return (
        <Stack gap={3}>
            <div className='cast d-flex flex-wrap justify-content-center'>{searchResult.map((r) => <Person key={r.url} person={r}/>)}</div>
            {total > limit && <Pagination counter={counter} setCounter={setCounter} total={total} limit={limit}/>}  
        </Stack>
    )
}



function WordToWordSearch ({searchedQuery}) {
    const [searchResult,    setSearchResults] = useState([]);

    useEffect(() => {
        async function loadWords() {
            const data = await load(`/api/related-words?words=${searchedQuery}`, { credentials: 'include'});
            setSearchResults(data.items);
        } loadWords();

    }, [searchedQuery]);

    return (
        <Stack gap={2} className='flex-wrap justify-content-center' direction='horizontal'>
            {searchResult.map((r) => <Badge key={r.url}>{r.word} ({r.count})</Badge> )}
        </Stack>
    )
}


function Search() {
    const [searchType,      setSearchType]          = useState(10);
    const [searchedQuery,   setSearchedQuery]       = useState('');
    const [searchInput,     setSearchInput]         = useState('');
    const [strcturedSearch, setStructuredSearch]    = useState({title:'', person:'', character:'', plot:''});
    const [structuredQuery, setStructuredQuery]     = useState(null);   
    const [error,           setError]               = useState('');
    const [counter,         setCounter]             = useState(0);

    const noneFilled = !strcturedSearch.title && !strcturedSearch.person && !strcturedSearch.character && !strcturedSearch.plot

    function handleChange(event) {
        setSearchType(Number(event.target.value));
        setCounter(0);
        setError('');

    }


    function search() {
        const query = searchInput.trim();

        if(query === '') {
            setError('Search cannot be empty');
            return;
        }

        setError('');
        setSearchedQuery(query);
        setCounter(0);

    }

    function searchStructured() {
        if(noneFilled){
            setError('Fill in at least one search field');
            return;
        }
        setError('');
        setStructuredQuery(strcturedSearch);
        setCounter(0);

    }

    return( 
        <Stack gap={3}>
            <h3 className='d-flex justify-content-center'>SEARCH</h3>
            <div><BackButton /></div>

            <Form.Group controlId='searchType'>
                <Form.Label>Search Type</Form.Label>
                <Form.Select value={searchType} onChange={handleChange}>

                    <option value={10}>Simple Search</option>
                    <option value={20}>Structured String Search</option>
                    <option value={30}>Name Search</option>
                    <option value={40}>Actor Search</option>
                    <option value={50}>Exact-match querying</option>
                    <option value={60}>Best-match querying</option>
                    <option value={70}>Word-to-words querying</option>
                    <option value={80}>Weighted querying</option>

                </Form.Select>

                {searchType === 20 ? 
                    <Form action={searchStructured} noValidate>
                        <Stack gap={3}>
                            <InputForm id='searchTitle'     label={"Title"}     placeholder={'Enter Search Title...'}     onChange={(value) => setStructuredSearch({...strcturedSearch, title:     value})}    value={strcturedSearch.title}     error={error}/>
                            <InputForm id='searchPlot'      label={"Plot"}      placeholder={'Enter Search Plot...'}      onChange={(value) => setStructuredSearch({...strcturedSearch, plot:      value})}    value={strcturedSearch.plot}      error={error}/>
                            <InputForm id='searchCharacter' label={"Character"} placeholder={'Enter Search Character...'} onChange={(value) => setStructuredSearch({...strcturedSearch, character: value})}    value={strcturedSearch.character} error={error}/>
                            <InputForm id='searchPerson'    label={"Person"}    placeholder={'Enter Search Person...'}     onChange={(value) => setStructuredSearch({...strcturedSearch, person:    value})}    value={strcturedSearch.person}    error={error}/>
                            <div className='d-flex justify-content-center' >
                                <Button className='button' type='submit'>Search</Button>
                            </div>
                        </Stack>

                    </Form>
                    :
                        
                    <Form action={search}>
                        <Stack gap={3}>
                            <InputForm id='searchQuery' label={"Search"} placeholder={'Enter Search...'} value={searchInput} onChange={setSearchInput} error={error} req={true}/>
                            <div className='d-flex justify-content-center' >
                                <Button className='button' type='submit'>Search</Button>
                            </div>
                        </Stack>
                    </Form>}

            </Form.Group>

            {searchType === 10 && searchedQuery   && <SimpleSearch searchedQuery={searchedQuery} counter={counter} setCounter={setCounter} />}

            {searchType === 20 && structuredQuery && <StructuredStringSearch searchedQuery={structuredQuery} counter={counter} setCounter={setCounter}/>}

            {searchType === 30 && searchedQuery   && <ActorSearch searchedQuery={searchedQuery} match={''} counter={counter} setCounter={setCounter}/>}

            {searchType === 40 && searchedQuery   && <ActorSearch searchedQuery={searchedQuery} match={'true'} counter={counter} setCounter={setCounter}/>}

            {searchType === 50 && searchedQuery   && <KeyWordSearch searchedQuery={searchedQuery.split(' ').join(',')} match={'all'} counter={counter} setCounter={setCounter}/>}

            {searchType === 60 && searchedQuery   && <KeyWordSearch searchedQuery={searchedQuery.split(' ').join(',')} match={'any'} counter={counter} setCounter={setCounter}/>}

            {searchType === 70 && searchedQuery   && <WordToWordSearch searchedQuery={searchedQuery.split(' ').join(',')} />}

            {searchType === 80 && searchedQuery   && <KeyWordSearch searchedQuery={searchedQuery.split(' ').join(',')} match={'weighted'} counter={counter} setCounter={setCounter}/>}

       

        </Stack>
    )

}

export default Search