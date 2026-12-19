import { useState } from "react"
import { Form, InputGroup, Button} from "react-bootstrap"
import 'bootstrap-icons/font/bootstrap-icons.min.css'

function PasswordForm({id, label, placeholder, value, onChange, error = ''}) {
    const [showPassword, setShowPassword] = useState(false);
    return(
        <Form.Group controlId={id}>
            <Form.Label>{label}</Form.Label>
            <InputGroup hasValidation>
                <InputGroup.Text><i className="bi bi-asterisk"></i></InputGroup.Text>
                <Form.Control required
                    type={showPassword ? 'text' : 'password'}
                    placeholder={placeholder}
                    value={value}
                    onChange={(c) => onChange(c.target.value)}
                    isInvalid={error !== ''}
                />
                <Button
                    variant="outline-secondary"
                    aria-label={showPassword ? 'hide the password' : 'show the password'}
                    onClick={() => setShowPassword(!showPassword)}
                >
                    <i className={showPassword ? 'bi bi-eye-slash-fill' : 'bi bi-eye-fill'}></i>

                </Button>
                <Form.Control.Feedback type='invalid'>{error}</Form.Control.Feedback>
            </InputGroup>
        </Form.Group>
    );    
}

export default PasswordForm;