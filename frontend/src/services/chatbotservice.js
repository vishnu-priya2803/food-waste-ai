import API from "./api";

// Send Message to AI Chatbot
export const sendMessage = async (message) => {

    const response = await API.post(
        "/chatbot",
        {
            message
        }
    );

    return response.data;

};

// Ask AI Question
export const askBot = async (message) => {

    const response = await API.post(
        "/chatbot",
        {
            message
        }
    );

    return response.data;

};