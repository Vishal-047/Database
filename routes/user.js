const express=require("express");
const { handleallUser, handleUserById, handleUpdateUserById, handleDeleteUserById, handlecreateUser } = require("../controllers/user");

const router=express.Router();


router.route("/")
.get(handleallUser)
.post(handlecreateUser)
router.route("/:id")
    .get(handleUserById)
    //PATCH request.....
    .patch(handleUpdateUserById)
    //DELETE request......
    .delete(handleDeleteUserById)


module.exports=router;
