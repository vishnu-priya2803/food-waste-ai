import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";


function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        name: "",

        email: "",

        phone: "",

        password: "",

        confirmPassword: "",

        role: "Donor"

    });

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {

            alert("Passwords do not match");

            return;

        }

        try {

            const res = await axios.post(

                "http://localhost:5000/api/auth/register",

                formData

            );

            alert(res.data.message || "Registration Successful");

            navigate("/login");

        }

        catch (error) {

            alert(

                error.response?.data?.message ||

                "Registration Failed"

            );

        }

    };

    return (

        <div className="register-container">

            <form
                className="register-form"
                onSubmit={handleSubmit}
            >

                <h2>Create Account</h2>

                <input

                    type="text"

                    name="name"

                    placeholder="Full Name"

                    value={formData.name}

                    onChange={handleChange}

                    required

                />

                <input

                    type="email"

                    name="email"

                    placeholder="Email"

                    value={formData.email}

                    onChange={handleChange}

                    required

                />

                <input

                    type="text"

                    name="phone"

                    placeholder="Phone Number"

                    value={formData.phone}

                    onChange={handleChange}

                    required

                />

                <select

                    name="role"

                    value={formData.role}

                    onChange={handleChange}

                >

                    <option value="Donor">Donor</option>

                    <option value="NGO">NGO</option>

                    <option value="Volunteer">Volunteer</option>

                </select>

                <input

                    type="password"

                    name="password"

                    placeholder="Password"

                    value={formData.password}

                    onChange={handleChange}

                    required

                />

                <input

                    type="password"

                    name="confirmPassword"

                    placeholder="Confirm Password"

                    value={formData.confirmPassword}

                    onChange={handleChange}

                    required

                />

                <button type="submit">

                    Register

                </button>

                <p>

                    Already have an account?

                    <Link to="/login"> Login</Link>

                </p>
                <p>
  Don't have an account?{" "}
  <Link to="/register">
    Register
  </Link>
</p>

            </form>

        </div>

    );

}

export default Register;