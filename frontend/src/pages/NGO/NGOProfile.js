import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import ProfileCard from "../../components/ProfileCard/ProfileCard";
import Loader from "../../components/Loader/Loader";

function NGOProfile() {

    const [ngo, setNgo] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        getProfile();

    }, []);

    const getProfile = async () => {

        try {

            const token = localStorage.getItem("token");

            const res = await axios.get(

                "http://localhost:5000/api/auth/profile",

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            setNgo(res.data.user);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };

    if (loading) return <Loader />;

    return (

        <>
            <Navbar />

            <div style={{ padding: "30px" }}>

                <h1>🏢 NGO Profile</h1>

                <ProfileCard user={ngo} />

            </div>

            <Footer />

        </>

    );

}

export default NGOProfile;