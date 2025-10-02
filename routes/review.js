const express = require("express");
const router=express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const Review = require('../models/review.js');
const Listing = require('../models/listing.js');
const { validateReview, isLoggedIn,isAuthor} = require("../middleware.js");
const reviewController  = require("../controllers/reviews.js");




//reviews
//post review
router.post("/",isLoggedIn,validateReview,wrapAsync( reviewController.createReview));

//delete review
router.delete("/:review_id",isLoggedIn,isAuthor,wrapAsync( reviewController.deleteReview));

module.exports=router;

