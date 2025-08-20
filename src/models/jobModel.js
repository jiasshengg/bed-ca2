const pool = require("../services/db");

// model to create job completion
module.exports.createJobCompletion = (data, callback) => {
  const SQLSTATEMENT = `
      INSERT INTO jobcompletion (job_id, user_id, completed) 
      VALUES (?, ?, ?) ;
      `;

  const VALUES = [data.job_id, data.user_id, data.completed,];

  pool.query(SQLSTATEMENT, VALUES, callback); // execute query
};

// model to get the points of the user
module.exports.getUserPoints = (user_id, callback) => {
  const SQLSTATEMENT = `
      SELECT points 
      FROM user 
      WHERE user_id = ?
      `;

  pool.query(SQLSTATEMENT, [user_id], callback); // execute query
};

// model for getting the points of the challenge
module.exports.getJobPoints = (job_id, callback) => {
  const SQLSTATEMENT = `
      SELECT reward
      FROM jobs
      WHERE job_id = ?
      `;

  pool.query(SQLSTATEMENT, [job_id], callback); // execute query
};

// model for updating the points
module.exports.updateUserPoints = (data, callback) => {
  const SQLSTATEMENT = `
      UPDATE user 
      SET points = ?
      WHERE user_id = ?
      `;

  const VALUES = [data.points, data.user_id];

  pool.query(SQLSTATEMENT, VALUES, callback); // execute query
};
