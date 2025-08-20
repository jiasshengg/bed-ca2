const pool = require('../services/db');

// model to create reviews
module.exports.createReview = (data, callback) => {
    const SQLSTATEMENT = `
    INSERT INTO Reviews (user_id, username, rating, review)
    VALUES (?, ?, ?, ?);
    `;
    const VALUES = [data.user_id, data.username, data.rating, data.review];

    pool.query(SQLSTATEMENT, VALUES, callback); // execute query
};

// model to show all reviews
module.exports.showReviews = (callback) =>
{
    const SQLSTATMENT = `
    SELECT username, rating, review FROM reviews;
    `;

    pool.query(SQLSTATMENT, callback); // execute query
}

// model to show reviews by id
module.exports.showReviewById = (data, callback) =>
{
    const SQLSTATMENT = `
    SELECT * FROM reviews
    WHERE review_id = ?;
    `;
    const VALUES = [data.review_id];
    
    pool.query(SQLSTATMENT, VALUES, callback); // execute query
}

// model to update reviews by id
module.exports.updateReviewById = (data, callback) =>
{
    const SQLSTATMENT = `
    UPDATE Reviews 
    SET rating = ?, review = ?
    WHERE review_id = ?;
    `;
    const VALUES = [data.rating, data.review, data.review_id];

    pool.query(SQLSTATMENT, VALUES, callback); // execute query
}

// model to delete reviews by id
module.exports.deleteReviewById = (data, callback) =>
{
    const SQLSTATMENT = `
    DELETE FROM Reviews 
    WHERE review_id = ?;
    `;
    const VALUES = [data.review_id];

    pool.query(SQLSTATMENT, VALUES, callback); // execute query
}