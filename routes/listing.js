const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require('../models/listing.js');
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer  = require('multer')
const { storage } = require("../cloudconfig.js");
const upload = multer({ storage})


router.route("/")
  .get(wrapAsync(listingController.index))
  .post(isLoggedIn,upload.single('Listing[image]'),validateListing , wrapAsync(listingController.createListing));
  
//new listing form
router.get("/new", isLoggedIn, listingController.RenderNewForm);


router.route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(isLoggedIn, isOwner,upload.single('Listing[image]'), validateListing, wrapAsync(listingController.updateListing))
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.deleteListing));



//edit listing form
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));



module.exports = router;