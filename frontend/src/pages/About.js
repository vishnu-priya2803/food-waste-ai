import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

function About() {

    return (

        <>
            <Navbar />

            <div style={{ padding: "40px", minHeight: "80vh" }}>

                <h1 style={{ color: "#2E7D32" }}>

                    About Our Project

                </h1>

                <p>

                    AI Food Waste Redistribution System is designed to reduce
                    food wastage by connecting food donors, NGOs and volunteers.

                </p>

                <br />

                <h3>Our Mission</h3>

                <p>

                    Deliver surplus food to needy people using Artificial
                    Intelligence and smart volunteer allocation.

                </p>

                <br />

                <h3>Our Vision</h3>

                <p>

                    Build a hunger-free society by reducing food waste.

                </p>

            </div>

            <Footer />
        </>

    );

}

export default About;