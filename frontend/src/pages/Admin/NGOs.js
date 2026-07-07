import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import Loader from "../../components/Loader/Loader";
import Footer from "../../components/Footer/Footer";

import "./Admin.css";

function NGOs() {

    const [ngos, setNgos] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        getNGOs();

    }, []);

    const getNGOs = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/ngo"
            );

            setNgos(res.data.ngos);

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    if (loading) return <Loader />;

    return (

        <>

            <Navbar />

            <div className="admin-container">

                <Sidebar />

                <div className="admin-content">

                    <h1>🏢 NGO Management</h1>

                    <table>

                        <thead>

                            <tr>

                                <th>Name</th>

                                <th>Email</th>

                                <th>Phone</th>

                                <th>City</th>

                                <th>Status</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                ngos.map((ngo)=>(

                                    <tr key={ngo._id}>

                                        <td>{ngo.ngoName}</td>

                                        <td>{ngo.email}</td>

                                        <td>{ngo.phone}</td>

                                        <td>{ngo.city}</td>

                                        <td>{ngo.status}</td>

                                    </tr>

                                ))

                            }

                        </tbody>

                    </table>

                </div>

            </div>

            <Footer />

        </>

    );

}

export default NGOs;