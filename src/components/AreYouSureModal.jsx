import { Modal, Button } from "react-bootstrap";

function AreYouSureModal({showBool, showFunction, onClickFunction, whatToDelete}) {

    return(
        <Modal show={showBool} onHide={() => showFunction(false)}>
            <Modal.Header closeButton>
                <Modal.Title>Delete {whatToDelete} ?</Modal.Title>
            </Modal.Header>
            <Modal.Body>Are you sure you want to delete {whatToDelete} ? This cannot be undone.</Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={() => showFunction(false)}>
                    Cancel
                </Button>
                <Button variant="danger" onClick={onClickFunction}>
                    Yes, delete
                </Button>
            </Modal.Footer>
        </Modal>
    );
}

export default AreYouSureModal;