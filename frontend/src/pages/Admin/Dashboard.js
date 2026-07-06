import {useEffect,useState} from "react";

import API from "../../services/api";

import Navbar from "../../components/Navbar/Navbar";

import Footer from "../../components/Footer/Footer";

function Dashboard(){

const[data,setData]=useState({});

useEffect(()=>{

fetchDashboard();

},[]);

const fetchDashboard = async () => {
  try {
    const response = await API.get("/dashboard");
    setData(response.data.dashboard);
  } catch (error) {
    console.log(error);
  }
};

return(

<>

<Navbar/>

<div
style={{
padding:"40px"
}}
>

<h1 align="center">

Dashboard

</h1>

<div
style={{
display:"flex",
justifyContent:"space-around",
marginTop:"40px",
flexWrap:"wrap",
gap:"20px"
}}
>

<Card
title="Total Donations"
value={data.totalFood}
/>

<Card
title="Available Food"
value={data.availableFood}
/>

<Card
title="Delivered Food"
value={data.deliveredFood}
/>

<Card
title="NGOs"
value={data.ngoCount}
/>

<Card
title="Volunteers"
value={data.volunteerCount}
/>

</div>

</div>

<Footer/>

</>

);

}

function Card({title,value}){

return(

<div
style={{
width:"220px",
padding:"25px",
background:"#2E7D32",
color:"white",
borderRadius:"10px",
textAlign:"center",
fontSize:"20px"
}}
>

<h3>{title}</h3>

<h1>{value}</h1>

</div>

);

}

export default Dashboard;