const express = require("express");
const reviewController = require("../controllers/reviewController.js");
const jwtMiddleware = require('../middleware/jwtMiddleware');

const router = express.Router() ; // creating router

router.post('/', jwtMiddleware.verifyToken, reviewController.createReview) ; // POST to verify token and to create review
router.get('/', reviewController.showReviews) ; // GET to show reviews
router.get('/:review_id', reviewController.showReviewById) ; // GET to show review by id
router.put('/:review_id', reviewController.updateReviewById); // PUT to update review by id
router.delete('/:review_id', reviewController.deleteReviewById); // DELETE to deleteve review by id


module.exports = router ; // exporting the router