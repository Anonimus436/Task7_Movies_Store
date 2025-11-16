const express = require("express");
const router = express.Router() ;
const genreController = require("../controllers/Genre.controller") ;

router.get("/" , genreController.showAll);
router.get("/:id" , genreController.showById);
router.post("/movies/:id" , genreController.addmoves);
router.post("/" , genreController.add);
router.put("/:id" , genreController.Update);
router.delete("/:id" , genreController.remove);

module.exports = router ;