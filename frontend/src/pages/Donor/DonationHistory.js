import React from "react";

function DonationHistory() {

  const donations = [
    {
      food: "Rice",
      quantity: 10,
      status: "Available"
    },
    {
      food: "Biryani",
      quantity: 5,
      status: "Delivered"
    }
  ];

  return (
    <div style={{ padding: "40px" }}>

      <h1 style={{ color: "#2E7D32" }}>
        Donation History
      </h1>

      <table
        border="1"
        cellPadding="10"
        style={{
          marginTop: "20px",
          width: "100%",
          borderCollapse: "collapse"
        }}
      >

        <thead>

          <tr>

            <th>Food</th>
            <th>Quantity</th>
            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          {donations.map((item, index) => (

            <tr key={index}>

              <td>{item.food}</td>

              <td>{item.quantity}</td>

              <td>{item.status}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default DonationHistory;