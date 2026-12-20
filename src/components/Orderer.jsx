import { Dropdown, DropdownButton } from "react-bootstrap";

function Orderer ({order, onChange}) {
    return (
        <DropdownButton
            id="dropdown-order"
            variant="secondary"
            title={order === 'asc' ? 'Ascending' : 'Descending'}
            data-bs-theme="dark"
        >
        
        <Dropdown.Item onClick={() => onChange('asc')}>Ascending</Dropdown.Item>
        <Dropdown.Item onClick={() => onChange('desc')}>Descending</Dropdown.Item>
    

       
        </DropdownButton>
    )
}

export default Orderer;