const express=require("express");
// console.log("router page is open");
const router = express.Router();
// console.log("router is ",router);

router.get("/home",(req, res)=>{
return res.json({name:"Ashutosh Yadav",Email:"ada@gmail.com"});
});

module.exports = router;