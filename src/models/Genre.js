const mongoose = require("mongoose");
const GENRE = mongoose.model("GENRE" , new mongoose.Schema({
  name : {
     type : String ,
     required : true ,
     unique : true 
  } ,

  description : {
    type : String
  } ,

  movies : [{
      type : mongoose.Schema.Types.ObjectId ,
      ref : "MOVIE"
    }]

} , {timestamps : true}
))
module.exports = GENRE ;