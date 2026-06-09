const mongoose=require("mongoose")

const technicalQuestionSchema=new mongoose.Schema({
    question:{
        type:String,
        required:[true,"required to move ahead!"]
    },
    intention:{
         type:String,
        required:[true,"required to move ahead!"]
    },
    answer:{
         type:String,
         required:[true,"required to move ahead!"]
    }

},{
    _id:false
})

const behaviouralQuestionSchema=new mongoose.Schema({
    question:{
        type:String,
        required:[true,"required to move ahead!"]
    },
    intention:{
         type:String,
        required:[true,"required to move ahead!"]
    },
    answer:{
         type:String,
         required:[true,"required to move ahead!"]
    }

},{
    _id:false
})

const skillGapSchema=new mongoose.Schema({
    skills:{
        type:String,
        required:[true,"required to move ahead!"]
    },
    severity:{
        type:String,
        enum:["low","medium","high"],
        required:[true,"required to move ahead!"]
    }

},{
    _id:false
})

const preperationPlanSchema=new mongoose.Schema({
    day:{
        type:Number,
        required:[true,"required to move ahead!"]
    },
    focus:{
        type:String,
        required:[true,"required to move ahead!"]
    },
    tasks:{
    
        type:String,
        required:[true,"required to move ahead!"]
    }
    
    

    
},{
    _id:false
})
const interviewreportschema=new mongoose.Schema({
    jobDescription:{
        type:String,
        required:[true,"required to move ahead!"]
    },
    resume:{
        type:String
    
    },
    selfDescription:{
        type:String
    },
    matchscore:{
        type:Number,
        min:0,
        max:100
    },
    technicalQuestion:[technicalQuestionSchema],
    behaviouralQuestion:[behaviouralQuestionSchema],
    skillGap:[skillGapSchema],
    preperationPlan :[ preperationPlanSchema],



    user:{
        type:mongoose.Schema.Types.ObjectId, 
        ref:"user"
    }

  

})

const interviewmodel = mongoose.model("interviewreport", interviewreportschema);

module.exports = interviewmodel;