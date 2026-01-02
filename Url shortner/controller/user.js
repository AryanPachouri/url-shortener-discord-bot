const express = require('express');
const User=require('../models/user');
const {createSession,getUserIdFromSession}=require('../services/auth')


async function handleUserSignUp(req,res) {
    const {name,email,password}=req.body;
    await User.create({name,email,password,role:"Normal"});
    return res.redirect("/");
}

async function handleUserLogin(req, res) {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });
  if (!user) {
    return res.status(401).render("login", { error: "Invalid Credentials" });
  }


  // ✅ store ONLY user._id
  const token = createSession(user);
  res.cookie("sessionId", token, {
    httpOnly: true,
  });

  return res.redirect("/");
}




module.exports={handleUserSignUp,handleUserLogin};