import {$authHost, $host} from "../http/index"

export const fetchFeedbacks = async (id) => {
    const {data} = await $host.get('api/rating/'+ id)
    return data
}

export const addFeedback = async (id, rate, feedback) => {
    const {data} = await $authHost.post('api/rating', {id, rate, feedback})
    return data
}

export const deleteFeedback = async (id) => {
    const {data} = await $host.delete('api/rating/'+ id)
}