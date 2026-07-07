import React from "react";
import ProfileCard from "../../components/ProfileCard/ProfileCard";

function Profile() {

  const user = {

    name: "Vishnu Priya",

    email: "vishnu@gmail.com",

    phone: "8309684225",

    role: "Donor",

    address: "Kukatpally",

    city: "Hyderabad",

    state: "Telangana",

    pincode: "500072",

    status: "Active",

    totalDonations: 15,

    profileImage: ""

  };

  return (

    <div>

      <ProfileCard user={user} />

    </div>

  );

}

export default Profile;