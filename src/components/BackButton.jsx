import { useNavigate } from "react-router";
import { Button } from "react-bootstrap";
import 'bootstrap-icons/font/bootstrap-icons.min.css'

function BackButton(){
    const navigate  = useNavigate();

    return (
        <Button
            variant="outline-secondary"
            aria-label={'go back'}
            onClick={() => navigate(-1)}
        >
            <i className="bi bi-arrow-left-square-fill"></i>

        </Button>
    );
}

export default BackButton;