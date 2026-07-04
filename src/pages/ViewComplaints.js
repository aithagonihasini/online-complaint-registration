import { useEffect, useState } from "react";
import axios from "axios";

function ViewComplaints() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/complaints");
      setComplaints(response.data);
    } catch (error) {
      alert("Error fetching complaints");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Complaints</h1>

      {complaints.map((complaint) => (
        <div
          key={complaint._id}
          style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px",
          }}
        >
          <h3>{complaint.title}</h3>

          <p>{complaint.description}</p>

          <p>
            <b>Category:</b> {complaint.category}
          </p>

          <p>
            <b>Status:</b> {complaint.status}
          </p>
        </div>
      ))}
    </div>
  );
}

export default ViewComplaints;