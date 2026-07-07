import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../../components/Navbar/Navbar";
import DashboardCards from "../../components/DashboardCards/DashboardCards";
import FoodCard from "../../components/FoodCard/FoodCard";
import ChatBot from "../../components/ChatBot/ChatBot";
import FoodMap from "../../components/Map/FoodMap";
import ProfileCard from "../../components/ProfileCard/ProfileCard";
import Loader from "../../components/Loader/Loader";
import Footer from "../../components/Footer/Footer";

function DonorDashboard() {

    const [foods, setFoods] = useState([]);

    const [user, setUser] = useState({});

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const token = localStorage.getItem("token");

            // Get Profile
            const profile = await axios.get(

                "http://localhost:5000/api/auth/profile",

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setUser(profile.data.user);

            // Get Food Donations
            const food = await axios.get(

                "http://localhost:5000/api/food"

            );

            setFoods(food.data.foods);

        }

        catch(error){

            console.log(error);

        }

        finally{

            setLoading(false);

        }

    };

    if(loading){

        return <Loader/>;

    }

    return(

        <>

        <Navbar/>

        <div
        style={{
            padding:"30px",
            background:"#f5f5f5",
            minHeight:"100vh"
        }}
        >

        <h1
        style={{
            color:"#2E7D32"
        }}
        >

        🍱 Donor Dashboard

        </h1>

        <p>

        Welcome back <b>{user.name}</b>

        </p>

        <br/>

        <DashboardCards/>

        <br/>

        <ProfileCard user={user}/>

        <br/>

        <h2>

        My Food Donations

        </h2>

        <div
        style={{
            display:"flex",
            flexWrap:"wrap",
            justifyContent:"center",
            gap:"20px"
        }}
        >

        {

        foods.map((food)=>(

        <FoodCard

        key={food._id}

        food={food}

        refreshFoods={loadDashboard}

        />

        ))

        }

        </div>

        <br/>

        <h2>

        Food Tracking

        </h2>

        <FoodMap/>

        <br/>

        <ChatBot/>

        </div>

        <Footer/>

        </>

    );

}

export default DonorDashboard;