const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
   url: String,
   filename: String,
  },
  price: Number,
  location: String,
  country: String,
  reviews:[
    {
      type:Schema.Types.ObjectId,
      ref:"Review"
    }
  ],
  owner:{
    type:Schema.Types.ObjectId,
    ref:"User"
  },
  // category:{
  //   type:String,
  //   enum:["Apartment","House","Villa","Cottage","Farmhouse","Condo","Cabin","Bungalow","Chalet","Other"],
  //   default:"Other"
  // }
   

 
});

listingSchema.post("findOneAndDelete",async function(listing){
if(listing){
    await Review.deleteMany({ 
      _id:{ $in: listing.reviews }
    })
  }
  
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;