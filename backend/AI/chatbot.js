const chatbot = (message) => {

    message = message.toLowerCase().trim();

    // Greetings
    if (
        message.includes("hello") ||
        message.includes("hi") ||
        message.includes("hey")
    ) {
        return "👋 Hello! Welcome to the AI Food Waste Redistribution System. How can I help you today?";
    }

    // Donate Food
    if (
        message.includes("donate") ||
        message.includes("food donation")
    ) {
        return "🍱 To donate food, go to the Donate Food page, fill in the food details, and submit the form.";
    }

    // NGO
    if (
        message.includes("ngo") ||
        message.includes("organization")
    ) {
        return "🏢 NGOs can view available food, accept donations, and coordinate food collection.";
    }

    // Volunteer
    if (
        message.includes("volunteer")
    ) {
        return "🚚 Volunteers collect food from donors and deliver it to NGOs.";
    }

    // Dashboard
    if (
        message.includes("dashboard")
    ) {
        return "📊 The dashboard displays food donations, NGOs, volunteers, reports, and analytics.";
    }

    // Register
    if (
        message.includes("register") ||
        message.includes("signup")
    ) {
        return "📝 Click Register and choose your role (Donor, NGO, Volunteer, or Admin).";
    }

    // Login
    if (
        message.includes("login") ||
        message.includes("sign in")
    ) {
        return "🔐 Login using your registered email and password.";
    }

    // Track Food
    if (
        message.includes("track") ||
        message.includes("location")
    ) {
        return "📍 After an NGO accepts your donation, you can track the volunteer's delivery using the live map.";
    }

    // Food Status
    if (
        message.includes("status")
    ) {
        return "📦 Food status can be Available, Accepted, Picked Up, or Delivered.";
    }

    // AI
    if (
        message.includes("ai")
    ) {
        return "🤖 AI automatically recommends the nearest NGO, assigns a volunteer, and prioritizes urgent food donations.";
    }

    // Reports
    if (
        message.includes("report")
    ) {
        return "📈 Reports display total donations, delivered food, NGOs, volunteers, and monthly statistics.";
    }

    // Contact
    if (
        message.includes("contact") ||
        message.includes("help")
    ) {
        return "☎️ Contact the administrator through the Contact page for further assistance.";
    }

    // Thank You
    if (
        message.includes("thank")
    ) {
        return "😊 You're welcome! Happy to help.";
    }

    // Default Response
    return "🤖 Sorry, I didn't understand your question. Please ask about food donation, NGOs, volunteers, tracking, dashboard, reports, login, or registration.";

};

module.exports = chatbot;