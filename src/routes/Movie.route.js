const express = require("express");
const router = express.Router() ;
const moveController = require("../controllers/Movie.controller") ;

router.get("/" , moveController.showAll);
router.get("/:id" , moveController.showById);
router.get("/get_movies/:id" , moveController.select);
router.post("/genre/:id" , moveController.addgenre);
router.post("/" , moveController.add);
router.put("/:id" , moveController.Update);
router.delete("/:id" , moveController.remove);

module.exports = router ;