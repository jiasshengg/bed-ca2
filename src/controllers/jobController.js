const jobModel = require('../models/jobModel'); // Updated model reference

// controller for creating jobs completion
module.exports.createJobCompletion = (req, res, next) => {
    if (!res.locals.user.user_id || !res.locals.user.username) {
        return res.status(401).json({
            error: "Please log in to submit a review."
        });
    }

    // getting data from request body
    const data = {
        user_id: res.locals.user.user_id,
        job_id: req.body.job,
        completed: req.body.completed
    };

    // function to award points
    const awardPoints = (user_id, job_id, completed) => {
        // fetching user's current points
        jobModel.getUserPoints(user_id, (error, userResults) => {
            if (error) {
                console.error("Error fetching user points:", error);
                return res.status(500).json(error);
            }

            if (!userResults || userResults.length === 0) {
                return res.status(404).json({ message: "User not found." });
            }

            let userPoints = userResults[0].points; // extract current points

            // if job is completed, fetch job reward points
            if (completed) {
                jobModel.getJobPoints(job_id, (jobError, jobResults) => {
                    if (jobError) {
                        console.error("Error fetching job reward:", jobError);
                        return res.status(500).json(jobError);
                    }

                    if (!jobResults || jobResults.length === 0) {
                        return res.status(404).json({ message: "Job not found." });
                    }

                    userPoints += jobResults[0].reward; // add job reward to user's points

                    // update user points
                    jobModel.updateUserPoints({ points: userPoints, user_id }, (updateError) => {
                        if (updateError) {
                            console.error("Error updating user points:", updateError);
                            return res.status(500).json(updateError);
                        }
                    });
                });
            }
        });
    };

    // callback function to handle database response
    const callback = (error, results) => {
        if (error) {
            console.error("Error in createJobCompletion:", error);
            return res.status(500).json(error);
        }

        // award points after job completion
        awardPoints(data.user_id, data.job_id, data.completed);

        // respond with success
        res.status(201).json({
            complete_id: results.insertId,
            ...data,
        });
    };

    // Call the model function
    jobModel.createJobCompletion(data, callback); // Updated function call
};
