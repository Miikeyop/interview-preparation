const mongoose=require("mongoose")


const userschema=new mongoose.Schema({
    email:{
        type:String,
        required:[true,"email is required"],
        unique:[true,"email already exist"],
        trim:true,
        lowercase:true,
    },
    username:{
        type:String,
        required:[true,"username is require"]
    },
    password:{
        type:String,
        required:[true,"password is required"],
        minlength:[6,"must be greater then 6 character"]
    }
})


const usermodel=mongoose.model("user",userschema)


module.exports=usermodel