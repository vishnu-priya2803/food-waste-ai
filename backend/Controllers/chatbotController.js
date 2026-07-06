const chatbot=require("../AI/chatbot");

const askBot=(req,res)=>{

const{message}=req.body;

const reply=chatbot(message);

res.json({

success:true,

reply

});

};

module.exports={

askBot

};