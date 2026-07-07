import API from "./api";

// Get All Volunteers
export const getVolunteers = async () => {

    const response = await API.get(
        "/volunteer"
    );

    return response.data;

};

// Get Single Volunteer
export const getVolunteer = async (id) => {

    const response = await API.get(
        `/volunteer/${id}`
    );

    return response.data;

};

// Register Volunteer
export const addVolunteer = async (volunteerData) => {

    const response = await API.post(
        "/volunteer",
        volunteerData
    );

    return response.data;

};

// Update Volunteer
export const updateVolunteer = async (id, volunteerData) => {

    const response = await API.put(
        `/volunteer/${id}`,
        volunteerData
    );

    return response.data;

};

// Delete Volunteer
export const deleteVolunteer = async (id) => {

    const response = await API.delete(
        `/volunteer/${id}`
    );

    return response.data;

};

// Assign Food
export const assignFood = async (volunteerId, foodId) => {

    const response = await API.put(

        `/volunteer/${volunteerId}/assign`,

        {

            foodId

        }

    );

    return response.data;

};

// Update Delivery Status
export const updateDeliveryStatus = async (foodId, status) => {

    const response = await API.put(

        `/volunteer/delivery/${foodId}`,

        {

            status

        }

    );

    return response.data;

};