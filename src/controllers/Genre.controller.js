const GENRE = require("../models/Genre");

class GenreController {
   async showAll (req , res){
        try{

         const genre = await GENRE.find().populate("movies");
         return res.status(200).json({Succcess : true , data : genre})
        
        }catch(error){
         throw new Error(error.message)
        }
    }

   async showById (req , res){
        try{

          const {id}  = req.params ;
          const genre = await GENRE.findById(id).populate("movies") ;
          return res.status(200).json({Succcess : true , data : genre})
       
        }catch(error){
        throw new Error(error.message)
        }
    }

   async add (req , res){
        try{

         const {name , description} = req.body ;
         const genre = await GENRE.create({name , description});
         return res.status(201).json({Succcess : true , data : genre})

        }catch(error){
             throw new Error(error.message)
        }
    }

   async Update (req , res){
        try{

          const {id} = req.params ;
          const {name , description} = req.body ;
          const genresearch = await GENRE.findById(id) ;
          if(!genresearch){
             return res.status(404).json({Success : false , data : null});
          }
          const newgenre = await GENRE.findByIdAndUpdate( id , {name , description})
          return res.status(200).json({Succcess :true , data : newgenre})

        }catch(error){
            throw new Error(error.message)
        }
    }

   async remove (req , res){
        try{

            const {id} = req.params ;
            const remgenre = await GENRE.findById(id) ;
            if(!remgenre){
                return res.status(404).json({Success : false , data : null});
            }
            const del = await GENRE.findByIdAndDelete(id) ;
             return res.status(200).json({Succcess : true , data : del})

        }catch(error){
           throw new Error(error.message)
        }
    }



    async addmoves(req , res) {
            try{
    
              const {id} = req.params ;
              const checkid = await GENRE.findById(id) ;
              if(!checkid){
                return res.status(404).json({Success : false , data : null});  
              }
    
              const { addmoves1 } = req.body ;
              checkid.movies = [...checkid.movies , addmoves1]
              await checkid.save();
           
              return res.status(200).json({Succcess : true , data : checkid})  
    
            }catch(error){
              throw new Error(error.message)
            }
        }

}
module.exports = new GenreController() ;
