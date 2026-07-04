import { useState } from "react";
import axios from "axios";

function Feedback() {
  const [formData, setFormData] = useState({
    complaint: "",
    user: "",
    rating: 5,
    comment: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/feedback",
        formData
      );

      alert(response.data.message);
    } catch (error) {
      alert("Feedback Failed");
    }
  };

  return (
    <div style={{ width: "500px", margin: "40px auto" }}>
      <h1>Feedback</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="complaint"
          placeholder="Complaint ID"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="user"
          placeholder="User ID"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="number"
          name="rating"
          placeholder="Rating"
          onChange={handleChange}
        />

        <br /><br />

        <textarea
          name="comment"
          placeholder="Comment"
          onChange={handleChange}
        />

        <br /><br />

        <button>Submit Feedback</button>

      </form>
    </div>
  );
}

export default Feedback;