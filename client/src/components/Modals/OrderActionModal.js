import {Button, Form, Modal} from "react-bootstrap";
import {useState} from "react";


const OrderActionModal = ({show, onHide, title, message, selectedAction, onConfirm, error, actionLoading}) => {
    const [trackingNumber, setTrackingNumber] = useState("");

    const onClose = ()=>{
        if(actionLoading) return
        setTrackingNumber("");
        onHide();
    }

    return (
        <Modal
        show={show}
        onHide={onClose}
        centered
        >
            <Modal.Header closeButton>
                <Modal.Title>
                    {title}
                </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {error && (
                    <p className='text-danger'>{error}</p>
                )}
                {message}
                {selectedAction === "Shipped" && (
                    <Form className="mt-3">
                        <Form.Group>
                            <Form.Control
                            required
                            type="text"
                            placeholder="Enter tracking number"
                            value={trackingNumber}
                            disabled={actionLoading}
                            onChange={(e) => setTrackingNumber(e.target.value)}
                            maxLength={50}
                            />
                        </Form.Group>
                    </Form>
                )}
            </Modal.Body>
            <Modal.Footer>
                <Button onClick={onClose} variant='dark'>Cancel</Button>
                <Button onClick={() => onConfirm(trackingNumber)} disabled={actionLoading || selectedAction === "Shipped" && !trackingNumber.trim()} variant='dark'>{actionLoading ? "Confirm in progress" : "Confirm"}</Button>
            </Modal.Footer>
        </Modal>
    );
};

export default OrderActionModal;