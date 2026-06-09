const jwt=require("jsonwebtoken")

const istokenblacklist=require("../models/logout.model")


async function authmiddleware (req,res,next){

    const token=req.cookies.token

    if(!token){
      return ( res.status(401).json({
            message:"token not found"
        }))
    }

    const blacklist=await istokenblacklist.findOne({
        token
    })
    if(blacklist){
        return ( res.status(401).json({
            message:"invalid"
        }))
    }

    try {
        const decoded=jwt.verify(token,process.env.JWT_SECRET)

        req.user=decoded
        next()
        
    } catch (error) {
        console.log(error);
        return ( res.status(401).json({
            message:"something went wrong"
        }))
        
    }


}

module.exports={authmiddleware}