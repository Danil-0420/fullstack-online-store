import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import {fetchFeedbacks} from "../http/ratingApi";
import {Card, Col, Container, Image, OverlayTrigger, Row, Spinner, Tooltip} from "react-bootstrap";
import info from "../assets/info.png";

const Feedback = ()=>{

    const [feedbacks, setFeedback] = useState([])
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(true)

    const {id} = useParams()

    useEffect(() => {
        setLoading(true)
        setError("")
        fetchFeedbacks(id).then(data => {setFeedback(data)}).catch(err => setError("There are no feedbacks")).finally(() => {
            setLoading(false)
        })
    }, [id])
    if(loading){
        return (
            <Container>
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </Spinner>
            </Container>
        )
    }

    return (
        <div className="mt-5">
            <h3>Feedbacks</h3>
            {feedbacks.feedback.map((feedback) => (
                <div className='border-0 shadow-sm rounded-4 my-4 p-4' key={feedback.id}>
                    <Row>
                        <Col md={3}>
                            <div>{feedback.rate}/5</div>
                            <div className='d-flex justify-content-start align-items-center'>
                                <div className='text-success'>Confirmed Purchase</div>
                                <OverlayTrigger
                                    placement="top"
                                    overlay={
                                        <Tooltip>
                                            This review is backed by a proof of purchase. This means you can be sure that the reviewer purchased the product at this store and is familiar with this model.
                                        </Tooltip>
                                    }
                                >
                                    <button
                                        type="button"
                                        className="btn btn-link p-1 border-0"
                                        aria-label="Purchase info"

                                    >
                                        <Image src={info} width={25} height={25} alt="" />
                                    </button>
                                </OverlayTrigger>
                            </div>
                            <div className='text-muted'>
                                <div>{feedback.user.user_name}</div>
                                <div>{new Date(feedback.createdAt).toDateString()}</div>
                            </div>
                        </Col>
                        <Col className='d-flex flex-column justify-content-between align-items-start p-2' md={9}>
                            <div>{feedback.feedback}</div>
                            <div>Does this feedback was helpful?</div>
                        </Col>
                    </Row>
                </div>
            ))}
        </div>
    )

}

export default Feedback