// This code is similar to restAPI.js but here we are using real time database and there we are appending it into a txt file....

//THIS IS A SEPERATE CODE AND IT'S SIMPLER AND CLEAN VERSION IS IN INDEX.JS..... THIS CODE IS VERY MUCH POLLUTED AND MESSY..........


const express=require("express");
const app=express();
const PORT=8001;
const mongoose=require('mongoose');

mongoose
.connect("mongodb://127.0.0.1:27017/mock_users")
.then(()=>console.log("Mongo database has been started"))
.catch(err=>console.log("Error occoured: ",err));

//schemma   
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
app.use(express.urlencoded({extended:false}));

app.use((req, res, next) => {
    console.log("METHOD:", req.method);
    console.log("CONTENT-TYPE:", req.headers["content-type"]);
    next();
});

app.get("/api/user",async (req,res)=>{
    const alluser=await(userdata.find({}));
    return res.json(alluser);
})
//for mobile view
app.get("/user",async (req,res)=>{
    const alluser=await(userdata.find({}));
    const html=`
    <ul>
    ${alluser.map((alluser=>`<li>${alluser.first_name} - ${alluser.email}</li>`)).join("")}
    </ul>`
    return res.send(html);
})
app.route("/api/user/:id")
    .get(async(req,res)=>{ 
        const { id } = req.params;

    // Invalid ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
            status: `Invalid user id: ${id}`
        });
    }
    const users=await userdata.findById(req.params.id);
    if(!users){
        return res.status(404).json({status:`Unable to find the user with id ${req.params.id}`});
    }
    return res.json(users);})
    //PATCH request.....
    .patch(async(req,res)=>{
        const {id}=req.params;
        // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
            status: `Invalid user id: ${id}`
        });
    }
    const updateduser=await userdata.findByIdAndUpdate(
        id,
        req.body,
        {new:true,runValidators:true}) //with new : true, it returns updated user... and runValidators: true, this tells MongoDB: // “Apply schema rules while updating” Without runValidators: true: MongoDB may allow invalid data 
    if(!updateduser){
        return res.status(404).json({status:"Unable to find the user"})
    }
    console.log("User updated successfully");
    return res.status(200).json({status:"Successfully Updated: ",user:updateduser});
})
    //DELETE request......
    .delete(async(req,res)=>{
    const {id}=req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({status:"Invalid userID"});
    }

    const deleteuser=await userdata.findByIdAndDelete(id);

    if(!deleteuser){
        return res.status(404).json({status:"User not found"});
    }
    return res.status(200).json({
        status:"User deleted Successfully",
        Details:deleteuser
    })
    
})

app.post("/api/user", async (req, res) => {

    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ error: "Request body missing" });
    }

    const { first_name, last_name, email, gender } = req.body;

    if (!first_name || !email || !gender) {
        return res.status(400).json({ error: "All fields required" });
    }

    const result = await userdata.create({
        first_name,
        last_name,
        email,
        gender
    });

    console.log("Inserted:", result);
    res.status(201).json(result);
});



app.listen(PORT,()=>console.log(`Server started at port ${PORT}`));