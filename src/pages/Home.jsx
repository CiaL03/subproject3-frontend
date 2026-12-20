import { useEffect, useState } from "react";
import { Stack } from "react-bootstrap";

import { load } from "../api/fetch";

import ScrollableRow from "../components/ScrollableRow";

function Home() {
    const [titles,          setTitles]  = useState([]);
    const [persons,         setPersons] = useState([]);

    useEffect(() => {
        async function loadTitles( ) {
            const offset = Math.floor(Math.random( ) * 1000)
            const data = await load('/api/titles?sort=votes&order=desc&excludeType=tvEpisode&offset=' + offset);

            setTitles(data.items);
        } loadTitles();

        async function loadPersons( ) {
            const offset = Math.floor(Math.random( ) * 1000)
            const data = await load('/api/persons?sort=rating&order=desc&offset=' + offset);

            setPersons(data.items);
        } loadPersons();
    }, []);


    return(
        <Stack gap={5}>
            <h1 className="d-flex justify-content-center">Welcome</h1>
            {titles.length > 0 && <ScrollableRow  items={titles} cardType={'titles'}/>}
            {persons.length > 0 && <ScrollableRow  items={persons} cardType={'persons'}/>}
        </Stack>
    )
}

export default Home;