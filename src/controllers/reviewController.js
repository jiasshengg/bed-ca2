const reviewModel = require("../models/reviewModel.js");

module.exports.createReview = async (req, res, next) => {

    // check if user is logged in before allowing pet adoption
    if (!res.locals.user.user_id || !res.locals.user.username) {
        return res.status(401).json({
            error: "Please log in to submit a review."
        });
    }

    // check if raating is chosen
    if(req.body.rating == undefined)
    {
        res.status(400).send("Error: rating is undefined");
        return;
    }

    // extractig rating and review from request body
    const data = {
        user_id: res.locals.user.user_id,
        username : res.locals.user.username,
        rating: req.body.rating,
        review: req.body.review
    }

    // callback function to handle responses 
    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error createReview:", error);
            res.status(500).json(error);
        } else {
            res.status(201).json(results); // send result back if review successfully created
        }
    }

    // call the reviewModel to create a new review
    reviewModel.createReview(data, callback);
}

// controller to show all the reviews
module.exports.showReviews = (req, res, next) => {

    // callback function to handle responses 
    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error showReviews:", error);
            res.status(500).json(error);
        } else {
            res.status(200).json(results);
        }
    }
    // call the reviewModel to show reviews
    reviewModel.showReviews(callback);
}

// controlller to show review by id 
module.exports.showReviewById = (req, res, next) => {

    const data = {
        review_id : req.params.review_id 
    }

    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error showReviewByUserId:", error);
            res.status(500).json(error);
        } else {
            if(results.length == 0) 
            {
                res.status(404).json({
                    message: "Review not found"
                });
            }
            else res.status(200).json(results[0]); // return the review if found
        }
    }

    // call the reviewModel to fetch review by user id
    reviewModel.showReviewById(data, callback);
}

// controller to update review by id
module.exports.updateReviewById = (req, res, next) => {

    // check if rating is selelcted
    if(req.body.rating == undefined)
    {
        res.status(400).send("Error: rating is undefined");
        return;
    }

    // extracting rating and review from req.body, review_id from params
    const data = {
        review_id : req.params.review_id,
        rating : req.body.rating,
        review : req.body.review
    }

    // callback to handle responses
    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error updateReviewById:", error);
            res.status(500).json(error);
        } else {
            if (results.affectedRows==0 ) {
                res.status(404).json({message :"Review not found"});
            } else {
            res.status(204).send();
            }
        }
    }

    // call the reviewModel to update review by id
    reviewModel.updateReviewById(data, callback);
}

// controller to delete review by id
module.exports.deleteReviewById = (req, res, next) => {

    // extracting data from params
    const data = {
        review_id: req.params.review_id
    };
    
    // callback to handle error responses
    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error deleteReviewById:", error);
            res.status(500).json(error);
        } else {
            if(results.affectedRows == 0) 
            {
                res.status(404).json({
                    message: "Review not found"
                });
            } else {
                res.status(204).send();
            }
        }
    }
    
    // call reviewModel to delete review by id
    reviewModel.deleteReviewById(data, callback);
}