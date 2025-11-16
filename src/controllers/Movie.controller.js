const MOVIE = require("../models/Movie");
const GENRE = require("../models/Genre"); 

class MovieController {
   async showAll (req , res){
        try{

         const move = await MOVIE.find().populate("genres");
         return res.status(200).json({Succcess : true , data : move})
        
        }catch(error){
         throw new Error(error.message)
        }
    }

   async showById (req , res){
        try{

          const {id}  = req.params ;
          const move = await MOVIE.findById(id).populate("genres") ;
          return res.status(200).json({Succcess : true , data : move})
       
        }catch(error){
        throw new Error(error.message)
        }
    }

   async add (req , res){
        try{

         const {title , director , releaseYear , rating , duration , description , price} = req.body ;
         const move = await MOVIE.create({title , director , releaseYear , rating , duration , description , price});
         return res.status(201).json({Succcess : true , data : move})

        }catch(error){
             throw new Error(error.message)
        }
    }

   async Update (req , res){
        try{

          const {id} = req.params ;
          const {title , director , releaseYear , duration , description , price} = req.body ;
          const movesearch = await MOVIE.findById(id) ;
          if(!movesearch){
             return res.status(404).json({Success : false , data : null});
          }
          const newmove = await MOVIE.findByIdAndUpdate(id , {title , director , releaseYear , duration , description , price})
          return res.status(200).json({Succcess :true , data : newmove})

        }catch(error){
            throw new Error(error.message)
        }
    }

   async remove (req , res){
        try{

            const {id} = req.params ;
            const remmove = await MOVIE.findById(id) ;
            if(!remmove){
                return res.status(404).json({Success : false , data : null});
            }
            const del = await MOVIE.findByIdAndDelete(id) ;
             return res.status(200).json({Succcess : true , data : del})

        }catch(error){
           throw new Error(error.message)
        }
    }


  async addgenre(req , res) {
        try{

          const {id} = req.params ;
          const checkid = await MOVIE.findById(id) ;
          if(!checkid){
            return res.status(404).json({Success : false , data : null});  
          }

          const { addnewgenre } = req.body ;
          checkid.genres = [...checkid.genres , addnewgenre]
          await checkid.save();
       
          return res.status(200).json({Succcess : true , data : checkid})  

        }catch(error){
          throw new Error(error.message)
        }
    }

    async select(req , res){
        try{
       const {id} = req.params ;
       const  genre = await GENRE.findById(id).populate("movies");
       if(!genre){
        return res.status(404).json({Success : false , data : null});
       }
       const datamov = genre.movies ;
       return res.status(200).json({Succcess : true , data : datamov})
        }
        catch(error){
        throw new Error(error.message)
        }
    }

}
module.exports = new MovieController() ;
