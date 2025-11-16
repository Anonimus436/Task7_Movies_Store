require("dotenv").config() ;
const express = require("express") ;
const app = express();
app.use(express.json());
app.use(express.urlencoded({extended : true}));
const port = process.env.PORT ;
const mongo = process.env.MANGO_URL ;


app.use("/api/genres" , require("./routes/Genre.route"));
app.use("/api/movies" , require("./routes/Movie.route"));

app.use(require("./middlewares/error"))

app.use(require("./middlewares/notfound"))

const mongoose = require("mongoose");
mongoose.connect(mongo)
.then(res =>{
app.listen(port , ()=>{
    console.log("The Server Is Running Successfully On Port : " , port);
})
})
.catch(err =>{
    console.log("Error :" , err.message)
})

