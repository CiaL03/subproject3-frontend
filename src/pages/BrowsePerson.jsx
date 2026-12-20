
function Person({person}) {
    const personUrlSplit = person.url.split('/');
    const nconst = personUrlSplit.pop()
    let years = `(${person.birthYear}-)`;

    if (person.deathYear !== null) {
        years = `(${person.birthYear} - ${person.deathYear})`;
    } else if (person.birthYear === null && person.deathYear === null) {
        years = ``;
    }

    const header = `${person.primaryName} ${years}`;

    // TODO: Add knownFor in extra
    // TODO: Add link to card that redirects to page for clicked person
    return (
        <div>
            <Link to={`/persons/${nconst}`}>
                <Card img_src={null} header={header} id={nconst} type={'person'}/>
            </Link>
        </div>
    );
}



// TODO: Add pagination for list of persons
export function BrowsePeople() {
    const [persons,    setPersons ] = useState([]);
    const [counter,     setCounter] = useState(0);
    const [total,       setTotal]   = useState(0);
    


    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(`${API}?limit=20&offset=${counter * 20}`);
                if (!res.ok) throw new Error("status = " + res.status);

                const data = await res.json();
                setTotal(data.total);
                setPersons(data.items);
            } catch (err) {
                console.error("Error: " + err.message);
            }
        }
        load();
    },[counter]);
    
    return(
        <div>
            {persons.length > 0 ?
                <div className='cast'>{persons.map((p) => <Person key={p.url} person={p}/>)}</div> : <p>Loading</p>}
                {total > 20 && <Pagination counter={counter} setCounter={setCounter} total={total}/>}
                
        </div>
    );
}


export default BrowsePeople;