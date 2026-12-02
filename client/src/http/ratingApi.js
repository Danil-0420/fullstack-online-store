import {$authHost, $host} from "../http/index"

export const fetchFeedbacks = async (id) => {
    const {data} = await $host.get('api/rating/'+ id)
    return data
}

export const checkReview = async (productId) => {
    const {data} = await $authHost.get('api/rating/can-review/' + productId)
    return data
}

export const addFeedback = async (productId, rate, feedback) => {
    const {data} = await $authHost.post('api/rating', {productId, rate, feedback})
    return data
}

export const deleteFeedback = async (id) => {
    const {data} = await $host.delete('api/rating/'+ id)
}