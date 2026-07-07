import API from "./api";

// Register
export const registerUser = async (userData) => {

    const response = await API.post(
        "/auth/register",
        userData
    );

    return response.data;

};

// Login
export const loginUser = async (userData) => {

    const response = await API.post(
        "/auth/login",
        userData
    );

    if (response.data.token) {

        localStorage.setItem(
            "token",
            response.data.token
        );

        localStorage.setItem(
            "user",
            JSON.stringify(response.data.user)
        );

    }

    return response.data;

};

// Logout
export const logoutUser = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

};

// Get Profile
export const getProfile = async () => {

    const response = await API.get(
        "/auth/profile"
    );

    return response.data;

};

// Update Profile
export const updateProfile = async (data) => {

    const response = await API.put(
        "/auth/profile",
        data
    );

    return response.data;

};