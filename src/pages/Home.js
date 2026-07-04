import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>Online Complaint Registration System</h1>

      <h2>Welcome to the Complaint Portal</h2>

      <p>
        Register, Login, Raise Complaints, Track Status and Give Feedback
      </p>

      <Link to="/register">
        <button>Register</button>
      </Link>

      <Link to="/login">
        <button style={{ marginLeft: "20px" }}>Login</button>
      </Link>
    </div>
  );
}

export default Home;