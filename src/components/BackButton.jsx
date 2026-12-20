import { useNavigate } from "react-router";
import { Button } from "react-bootstrap";
import 'bootstrap-icons/font/bootstrap-icons.min.css'

import '../css/Buttons.css'

function BackButton(){
    const navigate  = useNavigate();

    return (
        <Button style={{padding: "0", border: "none"}} 
            variant="outline-secondary"
            aria-label={'go back'}
            onClick={() => navigate(-1)}
        >
            <i className="bi bi-arrow-left-square-fill fs-1 button" ></i>

        </Button>
    );
}

export default BackButton;