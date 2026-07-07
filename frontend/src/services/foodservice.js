import API from "./api";

// Get All Foods
export const getFoods = async () => {

    const response = await API.get(
        "/food"
    );

    return response.data;

};

// Get Single Food
export const getFood = async (id) => {

    const response = await API.get(
        `/food/${id}`
    );

    return response.data;

};

// Add Food
export const addFood = async (foodData) => {

    const response = await API.post(
        "/food",
        foodData
    );

    return response.data;

};

// Update Food
export const updateFood = async (id, foodData) => {

    const response = await API.put(
        `/food/${id}`,
        foodData
    );

    return response.data;

};

// Delete Food
export const deleteFood = async (id) => {

    const response = await API.delete(
        `/food/${id}`
    );

    return response.data;

};

// Accept Food
export const acceptFood = async (id) => {

    const response = await API.put(
        `/food/accept/${id}`
    );

    return response.data;

};

// Get My Donations
export const getMyDonations = async () => {

    const response = await API.get(
        "/food/mydonations"
    );

    return response.data;

};