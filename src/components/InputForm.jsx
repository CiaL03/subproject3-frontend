import { Form, InputGroup } from "react-bootstrap";
import 'bootstrap-icons/font/bootstrap-icons.min.css'

function InputForm({id, label, placeholder, value, onChange, error = '', req = false}){
    return (
        <Form.Group controlId={id}>
            <Form.Label>{label}</Form.Label>
            <InputGroup hasValidation>
                {req ? <InputGroup.Text><i className="bi bi-asterisk"></i></InputGroup.Text> : null}
                <Form.Control required
                    placeholder={placeholder}
                    value={value}
                    onChange={(c) => onChange(c.target.value)}
                    isInvalid={error !== ''}
                />
                <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>
            </InputGroup>
        </Form.Group>
    );
}

export default InputForm;