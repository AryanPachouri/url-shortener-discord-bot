const express = require('express');
const URL = require("../models/url");
const router = express.Router();
const {restrictTo}=require("../middleware/auth.js");

router.get("/admin/urls",restrictTo(["ADMIN"]),async(req,res)=>{
    const allUrls=await URL.find({});
    res.render("home",{urls: allUrls,user: req.user,});
});

router.get("/",restrictTo(["USER", "ADMIN", "BOT"]),async(req,res)=>{
    const allUrls=await URL.find({createdBy:req.user._id});
    res.render("home",{urls: allUrls,user: req.user,});
});

router.get("/signup",(req,res)=>{
    res.render("signup");
});

router.get("/login",(req,res)=>{
    res.render("login");
});



module.exports = router; 