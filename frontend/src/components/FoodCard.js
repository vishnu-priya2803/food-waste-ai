function FoodCard({ food }) {
  return (
    <div
      style={{
        width: "320px",
        margin: "20px",
        padding: "20px",
        borderRadius: "12px",
        backgroundColor: "#ffffff",
        boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
        border: "1px solid #ddd",
      }}
    >
      <h2 style={{ color: "#2E7D32", textAlign: "center" }}>
        {food.foodName}
      </h2>

      <hr />

      <p>
        <strong>Quantity:</strong> {food.quantity}
      </p>

      <p>
        <strong>Location:</strong> {food.location}
      </p>

      <p>
        <strong>Expiry:</strong> {food.expiry}
      </p>

      <p>
        <strong>Donor:</strong> {food.donorName || "Anonymous"}
      </p>

      <p>
        <strong>Phone:</strong> {food.donorPhone || "Not Available"}
      </p>

      <p>
        <strong>Food Type:</strong> {food.foodType || "Veg"}
      </p>

      <p>
        <strong>Status:</strong>
        <span
          style={{
            color:
              food.status === "Available"
                ? "green"
                : food.status === "Requested"
                ? "orange"
                : "red",
            fontWeight: "bold",
          }}
        >
          {" "}
          {food.status}
        </span>
      </p>

      <button
        style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "#2E7D32",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          marginTop: "10px",
        }}
      >
        Request Food
      </button>
    </div>
  );
}

export default FoodCard;