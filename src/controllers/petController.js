const petModel = require("../models/petModel");
const db = require("../services/db.js");

// async function to check user points
async function checkUserPoints (user_id) {

    try {
        // query database to get user points based on user_id
        const [result] = await db
            .promise()
            .query("SELECT points FROM user WHERE user_id = ?", [user_id]);

        // throw error if user does not exist
        if (result.length === 0) {
            throw new Error("User not found");
        }
        
        // return the user's points
        return result[0].points;

    } catch (error) {
        console.error("Error checking user points:", error);
        throw error;
    }
}    

// controller code to adopt pets
module.exports.adoptPets = async (req, res, next) => {

    // check if user is logged in before allowing pet adoption
    if (!res.locals.user.user_id || !res.locals.user.username) {
        return res.status(401).json({
            error: "Please log in to adopt a pet."
        });
    }

    try {
        // get the points of the user
        const points = await checkUserPoints(res.locals.user.user_id);

        // check if user has enough points to adopt a pet
        if (points < 250) {
            return res.status(400).json({ message: "Not enough points to adopt a pet." });
        }

        // deducting 250 points
        await db.promise().query("UPDATE user SET points = points - 250 WHERE user_id = ?", [res.locals.user.user_id]);

        //eExtracting pet data from the request body
        const data = {
            user_id: res.locals.user.user_id,
            pet_name: req.body.pet_name,
            breed: req.body.breed
        };

        // calling the petModel function
        petModel.adoptPets(data, (error, results) => {
            if (error) {
                console.error("Error adopting pet:", error);
                return res.status(500).json(error);
            } else {
                res.status(201).json(results);
            }
        });
    } catch (error) {
        console.error("Error adopting pet:", error);
        res.status(500).json({ error: "Error processing adoption." });
    }
};
