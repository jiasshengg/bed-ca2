const pool = require('../services/db');

// model to adopt pets
module.exports.adoptPets = (data, callback) => {
    const SQLSTATEMENT = `
    INSERT INTO userpets (user_id, pet_name, breed)
    VALUES (?, ?, ?); 

    `;
    const VALUES = [data.user_id, data.pet_name, data.breed];

    pool.query(SQLSTATEMENT, VALUES, callback); // execute query
};
