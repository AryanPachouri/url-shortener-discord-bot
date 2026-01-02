require("dotenv").config();
const express = require('express');
const path = require("path");
const cookieParser = require('cookie-parser');


//models
const URL = require("./models/url");

//connect to database
const connectToMongoDB = require("./connect.js");

//routes
const urlRoute = require("./routes/url");
const staticRouter = require("./routes/staticRouter");
const userRoute = require("./routes/user");
const aiRoute = require("./routes/ai");

const {checkForAuthentication,restrictTo}=require("./middleware/auth.js");

//
const app = express();
const port = 8001;

//set view engine
app.set("view engine","ejs");
app.set("views", path.join(__dirname, "views"));

//middleware
app.use(express.json()); 
app.use(express.urlencoded({extended:false}));
app.use(cookieParser());
app.use(checkForAuthentication);


console.log("JWT_SECRET:", process.env.JWT_SECRET);

//connect to database
connectToMongoDB("mongodb://localhost:27017/urlShortner").then(() => {
    console.log("Connected to MongoDB");
}).catch((err) => {
    console.error("Failed to connect to MongoDB", err);
});

app.use("/url", restrictTo(["USER", "ADMIN", "BOT"]), urlRoute);  
app.use("/",staticRouter);
app.use("/ai", aiRoute);
app.use("/user",userRoute);

app.get("/test",async(req,res)=>{
    const allUrls=await URL.find({});
    res.render("home",{urls: allUrls});
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});