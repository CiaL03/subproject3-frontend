import { Dropdown, DropdownButton } from "react-bootstrap";

function Sorter ({sort, onChange, type}) {
    return (
        <DropdownButton
            id="dropdown-sort"
            variant="secondary"
            title={"Sort by " + sort}
            data-bs-theme="dark"
        >
        {type === 'persons' && <>
            <Dropdown.Item onClick={() => onChange('name')}>name</Dropdown.Item>
            <Dropdown.Item onClick={() => onChange('rating')}>rating</Dropdown.Item>
        </>}

        {type === 'titles' && <>
            <Dropdown.Item onClick={() => onChange('title')}>title</Dropdown.Item>
            <Dropdown.Item onClick={() => onChange('year')}>year</Dropdown.Item>
            <Dropdown.Item onClick={() => onChange('rating')}>rating</Dropdown.Item>
            <Dropdown.Item onClick={() => onChange('votes')}>votes</Dropdown.Item>
            <Dropdown.Item onClick={() => onChange('runtime')}>runtime</Dropdown.Item>
        </>}
        </DropdownButton>
    )
}

export default Sorter;