const errormessage = (err , req ,res , next)=>{
    const status = 500;
    const message = err.message || 'Internal Server Error' ;
    return res.status(status).json({Success : false , error : message })
} ;
module.exports = errormessage ;