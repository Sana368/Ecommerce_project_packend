const mongoose =require("mongoose");
// create a model data structuer
// userschema collecetion store cheyunna document strucure

const userSchema = new mongoose.Schema({
    // field name and type
    username:{
        type:String,
        required : true,
        unique:true,


    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    },

})
// user model create cheyuunu
const User=mongoose.model("User",userSchema);
module.exports=User;