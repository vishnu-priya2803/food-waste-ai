const chatbot=(message)=>{

message=message.toLowerCase();

if(message.includes("hello")){

return "Hello! Welcome to AI Food Waste Redistribution.";

}

if(message.includes("food")){

return "Donate food using Donate Food page.";

}

if(message.includes("ngo")){

return "Registered NGOs can accept donations.";

}

if(message.includes("volunteer")){

return "Volunteers collect food from donors.";

}

if(message.includes("dashboard")){

return "Dashboard shows analytics.";

}

return "Sorry. I don't understand.";

};

module.exports=chatbot;