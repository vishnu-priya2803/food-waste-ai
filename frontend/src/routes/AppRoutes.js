import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Home
import Home from "../pages/Home/Home";

// Authentication
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";

// Admin Pages
import Dashboard from "../pages/Admin/Dashboard";
import Food from "../pages/Admin/Food";
import NGOs from "../pages/Admin/NGOs";
import Users from "../pages/Admin/Users";
import Volunteers from "../pages/Admin/Volunteers";
import Reports from "../pages/Admin/Reports";
import Chatbot from "../pages/Admin/Chatbot";

// Donor Pages
import DonorDashboard from "../pages/Donor/DonorDashboard";
import DonateFood from "../pages/Donor/DonateFood";
import DonationHistory from "../pages/Donor/DonationHistory";

// NGO Pages
import NGODashboard from "../pages/NGO/NGODashboard";
import NGOProfile from "../pages/NGO/NGOProfile";
import AcceptFood from "../pages/NGO/AcceptFood";

// Volunteer Pages
import VolunteerDashboard from "../pages/Volunteer/VolunteerDashboard";
import VolunteerProfile from "../pages/Volunteer/VolunteerProfile";
import AssignedFood from "../pages/Volunteer/AssignedFood";
import About from "../pages/Volunteer/About";
import Contact from "../pages/Volunteer/Contact";
import FoodList from "../pages/Volunteer/FoodList";

// Common Pages
import Tracking from "../pages/Tracking/Tracking";
import NotFound from "../pages/NotFound/NotFound";

function AppRoutes() {

    return (

        <BrowserRouter>

            <Routes>

                {/* Home */}

                <Route
                    path="/"
                    element={<Home />}
                />

                {/* Authentication */}

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                {/* Admin */}

                <Route
                    path="/admin/dashboard"
                    element={<Dashboard />}
                />

                <Route
                    path="/admin/food"
                    element={<Food />}
                />

                <Route
                    path="/admin/ngos"
                    element={<NGOs />}
                />

                <Route
                    path="/admin/users"
                    element={<Users />}
                />

                <Route
                    path="/admin/volunteers"
                    element={<Volunteers />}
                />

                <Route
                    path="/admin/reports"
                    element={<Reports />}
                />

                <Route
                    path="/admin/chatbot"
                    element={<Chatbot />}
                />

                {/* Donor */}

                <Route
                    path="/donor/dashboard"
                    element={<DonorDashboard />}
                />

                <Route
                    path="/donor/donate"
                    element={<DonateFood />}
                />

                <Route
                    path="/donor/history"
                    element={<DonationHistory />}
                />

                {/* NGO */}

                <Route
                    path="/ngo/dashboard"
                    element={<NGODashboard />}
                />

                <Route
                    path="/ngo/profile"
                    element={<NGOProfile />}
                />

                <Route
                    path="/ngo/accept-food"
                    element={<AcceptFood />}
                />

                {/* Volunteer */}

                <Route
                    path="/volunteer/dashboard"
                    element={<VolunteerDashboard />}
                />

                <Route
                    path="/volunteer/profile"
                    element={<VolunteerProfile />}
                />

                <Route
                    path="/volunteer/assigned-food"
                    element={<AssignedFood />}
                />

                <Route
                    path="/volunteer/about"
                    element={<About />}
                />

                <Route
                    path="/volunteer/contact"
                    element={<Contact />}
                />

                <Route
                    path="/volunteer/food-list"
                    element={<FoodList />}
                />

                {/* Tracking */}

                <Route
                    path="/tracking"
                    element={<Tracking />}
                />

                {/* 404 Page */}

                <Route
                    path="*"
                    element={<NotFound />}
                />

            </Routes>

        </BrowserRouter>

    );

}

export default AppRoutes;