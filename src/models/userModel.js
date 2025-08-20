const pool = require("../services/db"); // importing database connection

// model to register user
module.exports.registerUser = (data, callback) => {
  const SQLSTATEMENT = `
    INSERT INTO user (username, points, email, password) 
    VALUES (?, ?, ?, ?) ;
    `;

  const VALUES = [data.username, data.points, data.email, data.password];

  pool.query(SQLSTATEMENT, VALUES, callback); // execute query
};

// model to show user by user id
module.exports.showUserById = (data, callback) => {
  const SQLSTATEMENT = `
        SELECT username, points FROM user
        WHERE user_id = ?;
        `;
  const VALUES = [data.user_id];

  pool.query(SQLSTATEMENT, VALUES, callback); // execute query
};

// model to show user's pets by user id
module.exports.showUserPetsById = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT pet_name, breed FROM userpets
        WHERE user_id = ?;
    ` ;
    const VALUES = [data.user_id];

    pool.query(SQLSTATEMENT, VALUES, callback); // execute query
}