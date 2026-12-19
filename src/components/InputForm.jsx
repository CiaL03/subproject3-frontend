import { Form, InputGroup } from "react-bootstrap";

function InputForm({id, label, placeholder, value, onChange, error = ''}){
    return (
        <Form.Group controlId={id}>
            <Form.Label>{label}</Form.Label>
            <InputGroup hasValidation>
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