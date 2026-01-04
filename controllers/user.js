const userdata=require("../models/user");
const mongoose=require("mongoose");

async function handleallUser(req,res) {
    const alluser=await(userdata.find({}));
    return res.json(alluser);
}
async function handleUserById(req,res) {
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
    return res.json(users);
}
async function handleUpdateUserById(req,res) {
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
}

async function handleDeleteUserById(req,res){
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
}

async function handlecreateUser(req,res){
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
}

async function mobUser(req,res){
      const alluser=await(userdata.find({}));
    const html=`
    <ul>
    ${alluser.map((alluser=>`<li>${alluser.first_name} - ${alluser.email}</li>`)).join("")}
    </ul>`
    return res.send(html);
}

module.exports={
    handleallUser,
    handleUserById,
    handleUpdateUserById,
    handleDeleteUserById,
    handlecreateUser,
    mobUser,
}