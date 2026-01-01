const mongoose = require("mongoose");
const review = require("./review");
const { type } = require("express/lib/response");
const Schema = mongoose.Schema; // baar baar hmhe ye (mongoose.Schema) na likhna pade isiliye hmne isko ek variable (Schema) mein store kar diya hai
const Review =require("./review.js");

// Here , we create the schema 
const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description : String,
    image: {
      url: String,
      filename: String,
  },
    price: Number,
    location: String,
    country: String,
    reviews: [
      {
        type: Schema.Types.ObjectId,
        ref: "Review",
      },
    ],

    owner:{
       type: Schema.Types.ObjectId,
       ref:"User",
    },

});

listingSchema.post("findOneAndDelete",async(listing)=>{
  if(listing){
    await Review.deleteMany({_id:{$in: listing.reviews}});
  }
});

//Here we create the model 
const Listing = mongoose.model("Listing", listingSchema);
//here We export the model using module.exports()
module.exports = Listing;