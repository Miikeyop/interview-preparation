
const usermodel=require("../models/user.model")

const logoutmodel=require("../models/logout.model")

const bcrypt=require("bcryptjs")

const authmiddleware=require("../middleware/auth.middleware")

const jwt=require("jsonwebtoken")

const tokenCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
};

async function registeruser(req,res){

    const {email,username,password}=req.body
    if(!email||!username||!password){
        return res.status(400).json({
            message:"provide all details first"
        })
    }

    const isuseralreadyexist=await usermodel.findOne(
        {email})
    if(isuseralreadyexist){
        return res.status(400).json({
            message:"user already exist"
        })
    }
    if(password.length<6){
        return res.status(400).json({
            message:"password must be greater than 6 character"
        })
    }

    const hash=await bcrypt.hash(password,10)



    const user =await usermodel.create({
        email,
        username,
        password:hash
    })
    const token =jwt.sign(
        {id:user._id,username:user.username},
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
    )  
    res.cookie("token",token,{ ...tokenCookieOptions, maxAge: 24 * 60 * 60 * 1000 })

    res.status(201).json({
        message:"user registerd successfully",
        user:{
              id:user._id,
              email:user.email,
              username:user.username
        }
    })
}

async function loginuser(req, res) {
  const { password, email } = req.body;

  const user = await usermodel.findOne({ email });

  if (!user) {
    return res.status(400).json({
      message: "user not found",
    });
  }

  const ispassvalid = await bcrypt.compare(password, user.password);
  if (!ispassvalid) {
    return res.status(400).json({
      message: "invalid password",
    });
  }

  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
  res.cookie("token", token, { ...tokenCookieOptions, maxAge: 24 * 60 * 60 * 1000 });

  res.status(200).json({
    message: "user login successfully",
    user: {
      id: user._id,
      email: user.email,
      username: user.username,
    },
  });
}


async function logoutuser(req,res){
    const token=req.cookies.token


    if(token){  

    await logoutmodel.create({
        token
    })
}
    res.clearCookie("token", tokenCookieOptions)

    res.status(200).json({
        message:"successfully token blacklist"
    })


}

async function getdetails(req, res) {
  const user = await usermodel.findById(req.user.id).select("username email");

  if (!user) {
    return res.status(404).json({
      message: "user not found",
    });
  }

  res.status(200).json({
    message: "user details fetched successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
}

module.exports={registeruser,loginuser,logoutuser,getdetails}
