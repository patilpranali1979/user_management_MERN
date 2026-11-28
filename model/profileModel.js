const mongoose = require('mongoose');
const profileSchema = mongoose.Schema({
    name:{
        type:String,
        unique:true,
        required:true
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    age:{
        type:Number,
        required:true
    }
},{timestamps:true}
)

const profileModel = mongoose.model("profile",profileSchema)

module.exports = profileModel