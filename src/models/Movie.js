const mongoose = require("mongoose");
const MOVIE = mongoose.model("MOVIE" , new mongoose.Schema({
  title : {
     type : String ,
     required : true 
  } ,

  director : {
    type : String ,
    required : true 
  } ,

  releaseYear : {
    type : Number ,
  } ,

  rating : {
    type : Number ,
    min : 0 ,
    max : 10
  } ,

  duration : {
    type : Number
  } ,

  description : {
    type : String 
  } ,

  price : {
    type : String ,
    required : true
  } ,

  // inStock : {
  //   type : true
  // } ,

  genres : [{
    type : mongoose.Schema.Types.ObjectId ,
    ref : "GENRE"
  }]
   
} , {timestamps : true}
))
module.exports = MOVIE ;