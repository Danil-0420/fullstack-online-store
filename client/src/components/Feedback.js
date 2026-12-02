import {useEffect, useState} from "react";
import {addFeedback, checkReview, fetchFeedbacks} from "../http/ratingApi";
import {Button, Col, Container, Image, OverlayTrigger, Row, Spinner, Tooltip} from "react-bootstrap";
import info from "../assets/info.png";
import FeedbackModal from "./Modals/FeedbackModal";


const Feedback = ({productId})=>{

    const [feedbacks, setFeedback] = useState([])
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(true)
    const [canReview, setCanReview] = useState(false)
    const [reviewLoading, setReviewLoading] = useState(false)
    const [reviewError, setReviewError] = useState('')
    const [reviewModalVisible, setReviewModalVisible] = useState(false);
    const [reviewModalLoading, setReviewModalLoading] = useState(false);
    const [reviewModalError, setReviewModalError] = useState("")


    useEffect(() => {
        let cancelled = false

        setLoading(true)
        setError("")
        fetchFeedbacks(productId).then(data => {
            if(!cancelled){
                if(!data){
                    setError("Error fetching feedback")
                }else{
                    setFeedback(data)
                }
            }
        }).catch(err => {
            if(!cancelled){
                setError("There are no feedbacks")
            }
        }
        ).finally(() => {
            if(!cancelled){
                setLoading(false)
            }
        })
        return () => {
            cancelled = true
        }
    }, [productId])


    useEffect(() => {
        let cancelled = false
        setReviewLoading(true)
        setReviewError('')
        setCanReview(false)
        checkReview(productId).then(data => {
            if(!cancelled){
                setCanReview(data.canReview)
            }
        }).catch(err => {
            if(!cancelled){
                setReviewError(err.response?.data?.message || "Unknown error")
            }
        }).finally(() => {
            if(!cancelled){
                setReviewLoading(false)
            }
        })
        return () => {
            cancelled = true
        }
    }, [productId])


    const handleAddReview = async (rate, review) => {
        if(reviewModalLoading) return
        console.log({productId, rate, review})
        try{
            setReviewModalLoading(true)
            setReviewModalError("")
            await addFeedback(productId, rate, review)

            const updatedFeedbacks = await fetchFeedbacks(productId)
            setFeedback(updatedFeedbacks)

            setReviewModalVisible(false)
            setCanReview(false)

        }catch(e){
            setReviewModalError(e.response?.data?.message || "Unknown error")
        }finally {
            setReviewModalLoading(false)
        }
    }



    if(loading || reviewLoading){
        return (
            <Container>
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </Spinner>
            </Container>
        )
    }

    if(error || reviewError){
        return (
            <Container>
                <p className='text-danger'>{error || reviewError}</p>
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
            {canReview && (
                <Button onClick={() => setReviewModalVisible(true)} variant="outline-success">Write a review</Button>
            )}
            <FeedbackModal
                show={reviewModalVisible}
                onHide={() => {setReviewModalVisible(false)}}
                onConfirm={handleAddReview}
                feedbackLoading={reviewModalLoading}
                error={reviewModalError}
            />
        </div>
    )

}

export default Feedback