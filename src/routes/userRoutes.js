const express = require("express");
const userController = require("../controllers/userController");
const jwtMiddleware = require('../middleware/jwtMiddleware');
const bcryptMiddleware = require('../middleware/bcryptMiddleware') ;

const router = express.Router(); // creating router

router.post('/register', userController.checkUsernameOrEmailExist, bcryptMiddleware.hashPassword, userController.registerUser, jwtMiddleware.generateToken, jwtMiddleware.sendToken); // POST to generate token, send token, register user, hash password and check if username of email exist
router.post("/login", userController.userLogin, bcryptMiddleware.comparePassword, jwtMiddleware.generateToken, jwtMiddleware.sendToken); // POST for user login, to comapre password, generate token and send token
router.get('/profile', jwtMiddleware.verifyToken, userController.showUserProfile); //GET to show user profile and to verify token

module.exports = router; // exporting router