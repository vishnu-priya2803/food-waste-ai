import React, { useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

function Contact() {

    const [form, setForm] = useState({

        name: "",

        email: "",

        message: ""

    });

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const submitForm = (e) => {

        e.preventDefault();

        alert("Message Sent Successfully!");

        setForm({

            name: "",

            email: "",

            message: ""

        });

    };

    return (

        <>
            <Navbar />

            <div className="form-container">

                <h2>Contact Us</h2>

                <form onSubmit={submitForm}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="message"
                        placeholder="Message"
                        rows="6"
                        value={form.message}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">

                        Send Message

                    </button>

                </form>

            </div>

            <Footer />

        </>

    );

}

export default Contact;