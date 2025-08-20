const express = require("express");
const jobController = require ('../controllers/jobController') ; //importing job controller
const jwtMiddleware = require('../middleware/jwtMiddleware'); // importing jwtMiddleware

const router = express.Router() ; // creating router

router.post('/', jwtMiddleware.verifyToken, jobController.createJobCompletion); // POST to create jobcomplletion while verifing jwt

module.exports = router ; // exporting the router