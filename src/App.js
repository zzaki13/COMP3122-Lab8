import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    email: "",
    fullName: "",
    address: "",
    city: "",
    province: "",
    postalCode: "",
  });

  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault(); 
    setSubmittedData(formData);
  };

  return (
    <div className="app">
      <h1>Lab Week 10 - Data Entry Form</h1>

      <form className="data-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <label htmlFor="fullName">Full Name:</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <label htmlFor="address">Address:</label>
          <input
            id="address"
            name="address"
            type="text"
            value={formData.address}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <label htmlFor="city">City:</label>
          <input
            id="city"
            name="city"
            type="text"
            value={formData.city}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <label htmlFor="province">Province:</label>
          <input
            id="province"
            name="province"
            type="text"
            value={formData.province}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <label htmlFor="postalCode">Postal Code:</label>
          <input
            id="postalCode"
            name="postalCode"
            type="text"
            value={formData.postalCode}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          Submit
        </button>
      </form>

     
    {submittedData && (
  <div className="result">
    <h2>Submitted Information</h2>

    <p>
      <span className="result-label">Email:</span>
      <span className="result-value">{submittedData.email}</span>
    </p>

    <p>
      <span className="result-label">Full Name:</span>
      <span className="result-value">{submittedData.fullName}</span>
    </p>

    <p>
      <span className="result-label">Address:</span>
      <span className="result-value">{submittedData.address}</span>
    </p>

    <p>
      <span className="result-label">City:</span>
      <span className="result-value">{submittedData.city}</span>
    </p>

    <p>
      <span className="result-label">Province:</span>
      <span className="result-value">{submittedData.province}</span>
    </p>

    <p>
      <span className="result-label">Postal Code:</span>
      <span className="result-value">{submittedData.postalCode}</span>
    </p>
  </div>
)}

    </div>
  );
}

export default App;
