import API from "./api";

// Get All NGOs
export const getNGOs = async () => {

    const response = await API.get("/ngo");

    return response.data;

};

// Get Single NGO
export const getNGO = async (id) => {

    const response = await API.get(`/ngo/${id}`);

    return response.data;

};

// Add NGO
export const addNGO = async (ngoData) => {

    const response = await API.post(
        "/ngo",
        ngoData
    );

    return response.data;

};

// Update NGO
export const updateNGO = async (id, ngoData) => {

    const response = await API.put(
        `/ngo/${id}`,
        ngoData
    );

    return response.data;

};

// Delete NGO
export const deleteNGO = async (id) => {

    const response = await API.delete(
        `/ngo/${id}`
    );

    return response.data;

};

// Verify NGO
export const verifyNGO = async (id) => {

    const response = await API.put(
        `/ngo/verify/${id}`
    );

    return response.data;

};