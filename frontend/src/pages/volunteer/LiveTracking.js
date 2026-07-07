import React from "react";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import FoodMap from "../../components/Map/FoodMap";

function LiveTracking() {

    return (

        <>

            <Navbar />

            <div style={{ padding: "30px" }}>

                <h1>📍 Live Tracking</h1>

                <p>

                    Track food delivery in real time.

                </p>

                <FoodMap />

            </div>

            <Footer />

        </>

    );

}

export default LiveTracking;