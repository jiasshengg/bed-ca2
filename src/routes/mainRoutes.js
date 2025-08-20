//////////////////////////////////////////////////////
// REQUIRE MODULES
//////////////////////////////////////////////////////
const express = require('express');

//////////////////////////////////////////////////////
// CREATE ROUTER
//////////////////////////////////////////////////////
const router = express.Router(); 

//////////////////////////////////////////////////////
// DEFINE ROUTES
//////////////////////////////////////////////////////

const userRoutes = require('./userRoutes') ; //import user related routes
const reviewRoutes = require('./reviewRoutes') ; // import review related routes
const petRoutes = require('./petRoutes') ; // import pet related routes
const jobRoutes = require('./jobRoutes') ; // import job related routes

const jwtMiddleware = require('../middleware/jwtMiddleware'); // importing jwtMiddleware
const bcryptMiddleware = require('../middleware/bcryptMiddleware');  // importing bcryptMiddleware
const authController = require('../controllers/authController') ;   // importing authController

router.use('/user', userRoutes) ; // define route for user 
router.use('/reviews', reviewRoutes) ; //define route for review
router.use('/pets', petRoutes) ; // define route for pet
router.use('/jobs', jobRoutes) ; // define route for job

router.post("/jwt/generate", authController.preTokenGeneration, jwtMiddleware.generateToken, authController.sendToken, jwtMiddleware.sendToken); // POST to generate jwt token 
router.get("/jwt/verify", jwtMiddleware.verifyToken, authController.tokenVerification); // GET to verify jwt token
router.post("/bcrypt/compare", authController.preCompareBcrypt, bcryptMiddleware.comparePassword, authController.showCompareSuccess); //POST to compare password using bcyrpt
router.post("/bcrypt/hash", bcryptMiddleware.hashPassword, authController.showHashing); // POST to hash password using bcrypt

//////////////////////////////////////////////////////
// EXPORT ROUTER
//////////////////////////////////////////////////////
module.exports = router; 