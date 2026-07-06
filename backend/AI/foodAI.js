// ===============================================
// AI Food Priority Prediction
// ===============================================

const predictPriority = (food) => {

    const quantity = Number(food.quantity) || 0;

    const expiry = food.expiry.toLowerCase();

    let priority = "Low";

    // High Priority
    if (
        expiry.includes("1") ||
        expiry.includes("2") ||
        expiry.includes("3") ||
        expiry.includes("4")
    ) {
        priority = "High";
    }

    // Large Quantity
    if (quantity >= 50) {
        priority = "High";
    }

    // Medium Quantity
    else if (quantity >= 20) {
        priority = "Medium";
    }

    // Small Quantity
    else {
        priority = "Low";
    }

    return priority;
};

// ===============================================
// AI Expiry Check
// ===============================================

const expiryStatus = (food) => {

    const expiry = food.expiry.toLowerCase();

    if (
        expiry.includes("1") ||
        expiry.includes("2") ||
        expiry.includes("3")
    ) {
        return "Urgent";
    }

    if (
        expiry.includes("4") ||
        expiry.includes("5") ||
        expiry.includes("6")
    ) {
        return "Moderate";
    }

    return "Safe";
};

// ===============================================
// AI Recommendation
// ===============================================

const recommendFood = (food) => {

    return {

        priority: predictPriority(food),

        expiryRisk: expiryStatus(food),

        recommendedNGO: "Nearest NGO",

        recommendedVolunteer: "Nearest Volunteer"

    };

};

module.exports = {

    predictPriority,

    expiryStatus,

    recommendFood

};