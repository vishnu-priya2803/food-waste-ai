import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import Loader from "../../components/Loader/Loader";
import Footer from "../../components/Footer/Footer";

import "./Admin.css";

function Volunteers() {

    const [volunteers, setVolunteers] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        getVolunteers();

    }, []);

    const getVolunteers = async () => {

        try {

            const token = localStorage.getItem("token");

            const res = await axios.get(

                "http://localhost:5000/api/volunteer",

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setVolunteers(res.data.volunteers);

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    const deleteVolunteer = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this volunteer?"
        );

        if (!confirmDelete) return;

        try {

            const token = localStorage.getItem("token");

            await axios.delete(

                `http://localhost:5000/api/volunteer/${id}`,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            alert("Volunteer Deleted Successfully");

            getVolunteers();

        }

        catch (error) {

            console.log(error);

            alert("Unable to delete volunteer");

        }

    };

    if (loading) {

        return <Loader />;

    }

    return (

        <>

            <Navbar />

            <div className="admin-container">

                <Sidebar />

                <div className="admin-content">

                    <h1>🚴 Volunteer Management</h1>

                    <p>

                        Manage all registered volunteers.

                    </p>

                    <table>

                        <thead>

                            <tr>

                                <th>Name</th>

                                <th>Email</th>

                                <th>Phone</th>

                                <th>City</th>

                                <th>Vehicle</th>

                                <th>Status</th>

                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                volunteers.length > 0 ?

                                volunteers.map((volunteer) => (

                                    <tr key={volunteer._id}>

                                        <td>{volunteer.name}</td>

                                        <td>{volunteer.email}</td>

                                        <td>{volunteer.phone}</td>

                                        <td>{volunteer.city}</td>

                                        <td>{volunteer.vehicleType}</td>

                                        <td>{volunteer.status}</td>

                                        <td>

                                            <button
                                                className="delete-btn"
                                                onClick={() =>
                                                    deleteVolunteer(volunteer._id)
                                                }
                                            >

                                                Delete

                                            </button>

                                        </td>

                                    </tr>

                                ))

                                :

                                <tr>

                                    <td colSpan="7">

                                        No Volunteers Found

                                    </td>

                                </tr>

                            }

                        </tbody>

                    </table>

                </div>

            </div>

            <Footer />

        </>

    );

}

export default Volunteers;