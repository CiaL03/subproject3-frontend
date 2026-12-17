import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { useState } from 'react';
import { Box, TextField } from '@mui/material';

import '../css/Titles.css'


function Search() {
    const [searchType, setSearchType] = useState('');
    const [searchedQuery, setSearchedQuery] = useState('');

    const handleChange = (event) => {
        setSearchType(event.target.value);
    }

    function search(formData) {
        const query = formData.get('query');
        setSearchedQuery(query);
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
                <TextField name='query' label='Search' fullWidth/>
                <button type='submit' variant='contained'>Search</button>
            </Box>

        </div>
    );
}

export default Search