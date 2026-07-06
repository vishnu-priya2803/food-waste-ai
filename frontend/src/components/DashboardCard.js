function DashboardCard({ title, value, color }) {
  return (
    <div
      style={{
        width: "250px",
        padding: "20px",
        margin: "15px",
        borderRadius: "10px",
        backgroundColor: color || "#2E7D32",
        color: "white",
        textAlign: "center",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
      }}
    >
      <h3>{title}</h3>

      <h1>{value}</h1>
    </div>
  );
}

export default DashboardCard;