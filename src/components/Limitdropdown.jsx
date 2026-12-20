import { Dropdown, DropdownButton } from "react-bootstrap";

function LimitDropdown ({limit, onChange}) {
    return (
        <DropdownButton
            id="dropdown-limit"
            variant="secondary"
            title={limit}
            data-bs-theme="dark"
        >
        <Dropdown.Item onClick={() => onChange(10)}>10</Dropdown.Item>
        <Dropdown.Item onClick={() => onChange(15)}>15</Dropdown.Item>
        <Dropdown.Item onClick={() => onChange(20)}>20</Dropdown.Item>
            
        </DropdownButton>
    )
}

export default LimitDropdown;