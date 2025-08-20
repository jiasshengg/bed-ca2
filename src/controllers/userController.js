const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../services/db.js");

// controller function to register a new user
module.exports.registerUser = (req, res, next) => {

  // check if all required fields are provided
  if (!req.body.username) {
    res.status(400).send("Error: username is undefined");
    return;
  } else if (!req.body.email) {
    res.status(400).send("Error: email is undefined");
    return;
  } else if (!req.body.password) {
    res.status(400).send("Error: password is undefined");
    return;
  }

  const data = {
    username: req.body.username,
    points: 0, // default points set to 0
    email: req.body.email,
    password: res.locals.hash, // hashed password
  };

  // callback function to handle response
  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error registerUser:", error);
      res.status(500).json(error);
    } else {
      console.log("registerUser results:", results);
      return res.status(201).json({
        message: "User registered successfully",
      });
    }
  };

  // call the userModel to register the user
  userModel.registerUser(data, callback);
};

// controller function to check if username or email is already taken
module.exports.checkUsernameOrEmailExist = async (req, res, next) => {
  try {
    const { username, email } = req.body;

    // query the database to check for existing username or email
    const [result] = await db
      .promise()
      .query("SELECT * FROM user WHERE username = ? OR email = ?", [
        username,
        email,
      ]);

    // if username or email already exists, return a conflict response
    if (result.length > 0) {
      return res.status(409).json({
        error: "Username or email is already taken.",
      });
    }

    next(); // proceed to the next middleware if no conflict
  } catch (error) {
    console.error("Error checking username or email:", error);
    res.status(500).json({
      error: "An internal server error occurred.",
    });
  }
};

// controller function to log in an existing user
module.exports.userLogin = async (req, res, next) => {
  try {
    // check if both username and password are filled
    if (!req.body.username) {
      res.status(400).send("Error:  is undefined");
      return;
    } else if (!req.body.password) {
      res.status(400).send("Error: password is undefined");
      return;
    }

    const { username, password } = req.body;

    // query the database to find the user by username
    const [result] = await db
      .promise()
      .query("SELECT * FROM user WHERE username = ?", [username]);

    // returning 404 response if user is not found
    if (result.length === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // checking if the provided password matches the stored hashed password
    const checkPassword = await bcrypt.compare(password, result[0].password);

    if (!checkPassword) {
      return res.status(401).json({
        message: "Incorrect password",
      });
    }

    // generating a JWT token if login is successful
    const token = jwt.sign(
      { user_id: result[0].user_id, username: result[0].username },
      process.env.JWT_SECRET_KEY,
      {
        expiresIn: process.env.JWT_EXPIRES_IN,
        algorithm: process.env.JWT_ALGORITHM,
      }
    );

    // return login success along with token
    return res.status(200).json({
      message: "Login successful",
      token: token
    });
  } catch (error) {
    console.error("Error login:", error);
    res.status(500).json({
      error: "An internal server error occurred.",
    });
  }
};

// controller function to fetch user profile and associated pets
module.exports.showUserProfile = async (req, res, next) => {
  const data = {
    user_id: res.locals.user.user_id
  };

  try {
    // userModel to show user by id
    const userResults = await new Promise((resolve, reject) => {
      userModel.showUserById(data, (error, results) => {
        if (error) reject(error);
        if (results.length === 0) {
          return res.status(404).json({ message: "User not found" });
        }
        resolve(results[0]);
      });
    });

    // user model to show user pets
    const petsResults = await new Promise((resolve, reject) => {
      userModel.showUserPetsById(data, (error, results) => {
        if (error) reject(error);
        resolve(results);
      });
    });

    // response
    return res.status(200).json({
      username: userResults.username,
      points: userResults.points,
      pets: petsResults
    });
    
  } catch (error) {
    console.error("Error fetching profile data:", error);
    res.status(500).json({ message: "An error occurred while fetching your profile." });
  }
};
