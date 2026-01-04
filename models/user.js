const mongoose=require('mongoose');

const userschema=new mongoose.Schema({
    first_name:{
        type:String,
        required:true,
    },
    last_name:{
        type:String,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    gender:{
        type:String,
        required:true
    },
},
{timestamps:true} 
);
const userdata=mongoose.model("userdata", userschema);

module.exports=userdata;