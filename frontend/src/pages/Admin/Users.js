import React,{useEffect,useState} from "react";
import axios from "axios";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import Loader from "../../components/Loader/Loader";
import Footer from "../../components/Footer/Footer";

import "./Admin.css";

function Users(){

const [users,setUsers]=useState([]);

const [loading,setLoading]=useState(true);

useEffect(()=>{

getUsers();

},[]);

const getUsers=async()=>{

try{

const token=localStorage.getItem("token");

const res=await axios.get(

"http://localhost:5000/api/users",

{

headers:{

Authorization:`Bearer ${token}`

}

}

);

setUsers(res.data.users);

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

<h1>👤 User Management</h1>

<table>

<thead>

<tr>

<th>Name</th>

<th>Email</th>

<th>Phone</th>

<th>Role</th>

<th>Status</th>

</tr>

</thead>

<tbody>

{

users.map((user)=>(

<tr key={user._id}>

<td>{user.name}</td>

<td>{user.email}</td>

<td>{user.phone}</td>

<td>{user.role}</td>

<td>{user.status}</td>

</tr>

))

}

</tbody>

</table>

</div>

</div>

<Footer/>

</>

);

}

export default Users;