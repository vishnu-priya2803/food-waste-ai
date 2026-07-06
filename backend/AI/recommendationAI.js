// ==========================================
// AI Recommendation Engine
// ==========================================

// Recommend NGO
const recommendNGO = (food, ngos) => {

    if (!ngos || ngos.length === 0) {
        return null;
    }

    // Return first active NGO
    const ngo = ngos.find(
        ngo => ngo.status === "Active"
    );

    return ngo || ngos[0];
};

// ==========================================
// Recommend Volunteer
// ==========================================

const recommendVolunteer = (volunteers) => {

    if (!volunteers || volunteers.length === 0) {
        return null;
    }

    // Return first available volunteer
    const volunteer = volunteers.find(
        volunteer => volunteer.status === "Available"
    );

    return volunteer || volunteers[0];
};

// ==========================================
// Calculate Pickup Time
// ==========================================

const calculatePickupTime = (priority) => {

    if (priority === "High") {
        return "Within 30 Minutes";
    }

    if (priority === "Medium") {
        return "Within 2 Hours";
    }

    return "Within 6 Hours";
};

// ==========================================
// Estimate Distance
// ==========================================

const estimateDistance = (
    donorCity,
    ngoCity
) => {

    if (
        donorCity &&
        ngoCity &&
        donorCity.toLowerCase() === ngoCity.toLowerCase()
    ) {
        return "5 KM";
    }

    return "15 KM";
};

// ==========================================
// Complete Recommendation
// ==========================================

const getRecommendation = (
    food,
    ngos,
    volunteers
) => {

    const selectedNGO = recommendNGO(
        food,
        ngos
    );

    const selectedVolunteer = recommendVolunteer(
        volunteers
    );

    const pickupTime = calculatePickupTime(
        food.priority
    );

    const distance = selectedNGO
        ? estimateDistance(
              food.location,
              selectedNGO.city
          )
        : "Unknown";

    return {

        ngo: selectedNGO,

        volunteer: selectedVolunteer,

        pickupTime,

        distance

    };

};

module.exports = {

    recommendNGO,

    recommendVolunteer,

    calculatePickupTime,

    estimateDistance,

    getRecommendation

};