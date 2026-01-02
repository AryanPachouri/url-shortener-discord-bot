const express = require('express');
const {handlegenerateNewShortURL,handleRedirect,handleGetAnalytics}=require("../controller/url")

const router = express.Router();

router.post("/",handlegenerateNewShortURL);
router.get("/:shortId",handleRedirect);
router.get("/analytics/:shortId",handleGetAnalytics);

module.exports=router;