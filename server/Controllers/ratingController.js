const {Op} = require('sequelize')
const ApiError = require('../error/ApiError')
const {Rating, Order_item, User} = require('../models/models')
const {Order} = require('../models/models')
const {json} = require("express");




class ratingController {
    async getFeedbacks(req, res, next){
        try{
            const {id} = req.params

            const feedback = await Rating.findAll({
                where: {productId: id},
                include: [
                    {
                        model: User,
                        attributes: ['user_name']
                    }
                ]
            })

            return res.json({feedback})
        } catch(e){
            next(ApiError.badRequest(e.message))
        }
    }

    async checkReview(req, res, next){
        try{
            const {productId} = req.params
            if(!productId){
                return next(ApiError.notFound('Product not found'))
            }
            const deliveredOrderItem = await Order_item.findOne({
                where: {
                    productId
                },
                include: [
                    {
                        model: Order,
                        where: {
                            userId: req.user.id,
                            status: "Delivered"
                        },
                        attributes: ['id'],
                        required: true
                    }
                ]
            })
            if(!deliveredOrderItem){
                return res.json({canReview: false})
            }

            const existedFeedBack = await Rating.findOne({where:{
                    userId: req.user.id,
                    productId
                }})

            if(existedFeedBack){
                return res.json({canReview: false})
            }

            return res.json({canReview: true})

        }
        catch(e){
            next(ApiError.badRequest(e.message))
        }
    }

    async addFeedback(req, res, next) {
        try {
            const {productId, rate, feedback} = req.body

            if (!rate || !productId) {
                return next(
                    ApiError.badRequest('You have to choose a product and a rating')
                )
            }

            if (!Number.isInteger(rate) || rate < 1 || rate > 5) {
                return next(
                    ApiError.badRequest('Rating must be an integer between 1 and 5')
                )
            }

            let normalizedFeedback = null

            if(feedback !== undefined && feedback !== null){
                if(typeof feedback !== 'string'){
                    return next(ApiError.badRequest('Feedback must be a string'))
                }
                normalizedFeedback = feedback.trim()
                if(normalizedFeedback.length > 200){
                    return next(ApiError.badRequest("Feedback must not exceed 200 characters"))
                }
            }


            const boughtProduct = await Order_item.findOne({
                where: {
                    productId
                },
                include: [
                    {
                        model: Order,
                        where: {
                            userId: req.user.id,
                            status: "Delivered"
                        },
                        attributes: ['id'],
                        required: true
                    }
                ]
            })

            if (!boughtProduct) {
                return next(
                    ApiError.badRequest(
                        'You must buy and receive the product before rating it'
                    )
                )
            }

            const existingRating = await Rating.findOne({
                where: {
                    userId: req.user.id,
                    productId
                }
            })

            if (existingRating) {
                return next(
                    ApiError.badRequest('You have already rated this product')
                )
            }

            const rating = await Rating.create({
                userId: req.user.id,
                productId,
                rate,
                feedback: normalizedFeedback
            })

            return res.status(201).json(rating)
        } catch (e) {
            if(e.name === "SequelizeUniqueConstraintError"){
                return next(ApiError.badRequest('You have already rated this product'))
            }
            next(ApiError.badRequest(e.message))
        }
    }

    async deleteFeedback(req, res, next){

        try{
            const {id} = req.params

            const deleteRating = await Rating.destroy({where: {id: id}})

            if(!deleteRating){
                return res.json("There is no such feedback")
            }

            return res.json("Feedback deleted")
        }catch(e){
            next(ApiError.badRequest(e.message))
        }


    }

}

module.exports = new ratingController()