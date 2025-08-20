const express = require("express");
const petController = require("../controllers/petController.js");
const jwtMiddleware = require('../middleware/jwtMiddleware');

const router = express.Router() ; // creating router

router.post('/', jwtMiddleware.verifyToken, petController.adoptPets ) ; // POST to verify token and adopt pets

module.exports = router ; // exporting the router