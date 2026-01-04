// This code is similar to restAPI.js but here we are using real time database and there we are appending it into a txt file....
const express=require("express");
const connectmongodb=require('./connection');
const logreqres = require("./middleware");
const userRoute=require('./routes/user');
const { mobUser } = require("./controllers/user");

const app=express();
const PORT=8001;

connectmongodb("mongodb://127.0.0.1:27017/mock_users")
.then(()=>{console.log("MongoDB connected")})
.catch(err=>console.log("Error occoured: ",err));


app.use(express.json());
app.use(express.urlencoded({extended:false}));

app.use((req, res, next) => {
    console.log("METHOD:", req.method);
    console.log("CONTENT-TYPE:", req.headers["content-type"]);
    next();
});
app.use(logreqres("api_log.txt"));

app.use("/api/user",userRoute);
app.get("/user",mobUser); //mobUser is a route handler function, not middleware. Route handlers need to be registered with HTTP method-specific functions like app.get(), app.post(), etc.


app.listen(PORT,()=>console.log(`Server started at port ${PORT}`));