const Review = require('../models/review.js');
const Listing = require('../models/listing.js');


module.exports.createReview = async (req, res) => {
 
    const listing = await Listing.findById(req.params.id).populate("reviews");
    if (!listing) return res.status(404).send("Listing not found");

    const newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    await newReview.save();

    listing.reviews.push(newReview._id);
    await listing.save();
    req.flash("success","Created new review!");

    res.redirect(`/listings/${listing._id}`);
  
};

module.exports.deleteReview = async (req, res) => {
  const {id, review_id } = req.params;
  await Review.findByIdAndDelete(review_id);
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: review_id } });
  req.flash("success","Successfully deleted a review!");
 
  
  res.redirect(`/listings/${id}`);
};