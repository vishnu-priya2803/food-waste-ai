import React,{useEffect,useState} from "react";
import axios from "axios";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import DashboardCards from "../../components/DashboardCards/DashboardCards";
import Loader from "../../components/Loader/Loader";
import Footer from "../../components/Footer/Footer";

import "./Admin.css";

function Reports(){

const [report,setReport]=useState(null);

const [loading,setLoading]=useState(true);

useEffect(()=>{

getReport();

},[]);

const getReport=async()=>{

try{

const res=await axios.get(

"http://localhost:5000/api/reports"

);

setReport(res.data);

}

catch(error){

console.log(error);

}

finally{

setLoading(false);

}

};

if(loading) return <Loader/>;

return(

<>

<Navbar/>

<div className="admin-container">

<Sidebar/>

<div className="admin-content">

<h1>📊 Reports & Analytics</h1>

<DashboardCards/>

<div className="dashboard-section">

<h2>System Summary</h2>

<p><strong>Total Food:</strong> {report?.totalFood}</p>

<p><strong>Delivered Food:</strong> {report?.deliveredFood}</p>

<p><strong>Available Food:</strong> {report?.availableFood}</p>

<p><strong>Total NGOs:</strong> {report?.ngoCount}</p>

<p><strong>Total Volunteers:</strong> {report?.volunteerCount}</p>

<p><strong>Total Users:</strong> {report?.userCount}</p>

</div>

</div>

</div>

<Footer/>

</>

);

}

export default Reports;