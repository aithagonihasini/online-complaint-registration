import { useState } from "react";
import axios from "axios";

function Complaint() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    user: "",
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
        "http://localhost:5000/api/complaints",
        formData
      );

      alert(response.data.message);
    } catch (error) {
      alert(error.response?.data?.message || "Complaint Failed");
    }
  };

  return (
    <div style={{ width: "500px", margin: "40px auto" }}>
      <h1>Create Complaint</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          placeholder="Complaint Title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <br /><br />

        <textarea
          name="description"
          placeholder="Complaint Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="text"
          name="user"
          placeholder="User ID"
          value={formData.user}
          onChange={handleChange}
          required
        />

        <br /><br />

        <button type="submit">
          Submit Complaint
        </button>

      </form>
    </div>
  );
}

export default Complaint;