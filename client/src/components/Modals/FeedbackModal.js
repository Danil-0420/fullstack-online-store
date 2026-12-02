import {Button, Form, Modal} from "react-bootstrap";
import {useState} from "react";


const FeedbackModal = ({show, onHide, onConfirm, feedbackLoading, error}) => {
    const [review, setReview] = useState('')
    const [rate, setRate] = useState(0)

    return (
        <Modal
        show={show}
        onHide={onHide}
        centered
        >
            <Modal.Header closeButton>
                <Modal.Title>Write a review</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    {error && (
                        <p className='text-danger'>{error}</p>
                    )}
                    <Form.Control
                        value={review}
                        onChange={(e) => setReview(e.target.value)}
                        maxLength={200}
                        as="textarea"
                        rows={4}
                        style={{resize: 'none'}}
                        placeholder={"Write what do you think about this product"}/>
                    <Form.Group>
                        <div className='text-muted end small mt-1'>
                            {review.length} / 200
                        </div>
                        <Form.Label className='mt-3'>Choose rate</Form.Label>
                        <Form.Select
                            value={rate}
                            onChange={(e) => setRate(Number(e.target.value))}>
                            <option value="">Choose rate</option>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                        </Form.Select>
                    </Form.Group>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button onClick={onHide} variant='outline-danger'>Cancel</Button>
                <Button disabled={!rate || feedbackLoading} variant='outline-success' onClick={() => onConfirm(rate, review)}>{feedbackLoading ? "Adding a review" : "Add review"}</Button>
            </Modal.Footer>
        </Modal>
    )
}

export default FeedbackModal