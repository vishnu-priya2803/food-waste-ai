const express=require("express");

const router=express.Router();

const{

askBot

}=require("../Controllers/chatbotController");

router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Chatbot API is working"
  });
});

router.post("/", askBot);

module.exports=router;