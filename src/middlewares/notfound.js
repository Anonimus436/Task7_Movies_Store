const notfound = (req , res) => res.status(500).json({Success : false , message : "Not Found"}) ;
module.exports = notfound ; 