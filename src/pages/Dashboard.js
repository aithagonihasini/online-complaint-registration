import { useNavigate } from "react-router-dom";

function Dashboard() {
    
    const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>User Dashboard</h1>

      <h2>Welcome to Online Complaint Registration System</h2>

      <button onClick={() => navigate("/complaint")}>
  Create Complaint
</button>

      <br /><br />

      <button onClick={() => navigate("/view")}>
  View My Complaints
</button>

      <br /><br />
<button onClick={() => navigate("/feedback")}>
  Give Feedback

</button>
      
    </div>
  );
}

export default Dashboard;