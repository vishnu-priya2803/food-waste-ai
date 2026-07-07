import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Loader from "../../components/Loader/Loader";
import FoodCard from "../../components/FoodCard/FoodCard";

function FoodList() {

    const [foods, setFoods] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        getFoods();

    }, []);

    const getFoods = async () => {

        try {

            const res = await axios.get(

                "http://localhost:5000/api/food"

            );

            setFoods(res.data.foods);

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

        <div style={{padding:"30px"}}>

        <h1 style={{color:"#2E7D32"}}>

        Available Food Donations

        </h1>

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

        refreshFoods={getFoods}

        />

        ))

        }

        </div>

        </div>

        <Footer/>

        </>

    );

}

export default FoodList;