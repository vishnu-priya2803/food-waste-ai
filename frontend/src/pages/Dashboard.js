import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";

function Dashboard() {
  return (
    <>
      <Navbar />

      <h2 style={{ textAlign: "center" }}>Dashboard</h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap"
        }}
      >
        <DashboardCard title="Food Donations" value="120" />

        <DashboardCard title="NGOs" value="30" />

        <DashboardCard title="Volunteers" value="55" />

        <DashboardCard title="Deliveries" value="90" />
      </div>
    </>
  );
}

export default Dashboard;