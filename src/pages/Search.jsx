
import { useEffect, useState } from 'react';
import { Button, Stack } from 'react-bootstrap';

import '../css/Titles.css'

import { Title } from './Titles';
import Pagination from '../components/Pagination';
import { load } from '../api/fetch';
import BackButton from '../components/BackButton';
import { Form } from 'react-router';
import InputForm from '../components/InputForm';

import '../css/Buttons.css'

const limit = 20;



function SimpleSearch({searchedQuery, counter, setCounter}) {
    const [searchResult,    setSearchResults] = useState([]);
    const [total,           setTotal]         = useState(0);

    useEffect(() => {
        async function loadSearch() {
            const data = await load('/api/titles?text' + searchedQuery + '&limit=' + limit + '&offset=' + (counter * limit), { credentials: 'include' });

            setTotal(data.total);
            setSearchResults(data.items);
        } loadSearch();

    }, [searchedQuery, counter]);

 
    return (
        <Stack gap={3}>
            <div className='cast d-flex flew-wrap justify-content-center'>{searchResult.map((r) => <Title key={r.url} title={r}/>)}</div>
            {total > limit && <Pagination counter={counter} setCounter={setCounter} total={total} limit={limit}/>}  
        </Stack>
    )
}


function StructuredStringSearch ({searchedQuery, counter, setCounter}) {
    const [searchResult,    setSearchResults]   = useState([]);
    const [total,           setTotal]           = useState(0);

    useEffect(() => {
        async function loadTitles() {
            const searchFilter  = `plot=${searchedQuery.plot}&character=${searchedQuery.character}&person=${searchedQuery.person}`;
                const data          = await load(`/api/titles?${searchFilter}&limit=${limit}&offset=${counter * limit}`, {credentials: 'include'});
                
                setTotal(data.total);
                setSearchResults(data.items); return [];
        } loadTitles();

    }, [searchedQuery, counter]);

    return (
        <Stack gap={3}>
            <div className='cast d-flex flew-wrap justify-content-center'>{searchResult.map((r) => <Title key={r.url} title={r}/>)}</div>
            {total > limit && <Pagination counter={counter} setCounter={setCounter} total={total} limit={limit}/>}  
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
        setSearchType(event.target.value);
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
        setStructuredQuery(strcturedSearch);
        setCounter(0);

    }

    return( 
        <Stack gap={3}>
            <h3 className='d-flex justify-content-center'>SEARCH</h3>
            <div><BackButton /></div>

            <Form.Group cotrolId='searchType'>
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
                            <InputForm id='searchTitle'     label={"Title"}     placeholder={'Enter Search Title...'}     onChange={(e) => setStructuredSearch({...strcturedSearch, title: e.target.value})}        value={strcturedSearch.title}     error={error}/>
                            <InputForm id='searchPlot'      label={"Plot"}      placeholder={'Enter Search Plot...'}      onChange={(e) => setStructuredSearch({...strcturedSearch, plot: e.target.value})}         value={strcturedSearch.plot}      error={error}/>
                            <InputForm id='searchCharacter' label={"Character"} placeholder={'Enter Search Character...'} onChange={(e) => setStructuredSearch({...strcturedSearch, character: e.target.value})}    value={strcturedSearch.character} error={error}/>
                            <InputForm id='searchPerson'    label={"Person"}    placeholder={'Enter Search Title...'}     onChange={(e) => setStructuredSearch({...strcturedSearch, person: e.target.value})}       value={strcturedSearch.person}    error={error}/>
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