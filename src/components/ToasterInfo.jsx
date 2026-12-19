import { Toast, ToastContainer } from 'react-bootstrap'

function ToasterInfo({show, setShow, header, body}) {
    return (
        <ToastContainer position='top-center'>
            <Toast onClose={() => setShow(false)} show={show} delay={3000} autohide>
                <Toast.Header>
                    <strong className='me-auto'>{header}</strong>
                </Toast.Header>
                <Toast.Body>
                    {body}
                </Toast.Body>
            </Toast>
        </ToastContainer>
    );
}

export default ToasterInfo;