const fs=require("fs");

function logreqres(filename){
    return (req,res,next)=>{
        console.log("Hello from middleware 1");

    fs.appendFile(filename, `\n${Date.now()}, ${req.method}, ${req.path}`,(err)=>{
        if(err){
            console.log("Error in appending the log file",err);
        }
    });
    next();
    }
}

module.exports=logreqres;