"use client";
import { useState } from "react";

export default function BookingForm() {
  const [service, setService] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    date: "",
    details: {},
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDetailChange = (e) => {
    setFormData({
      ...formData,
      details: {
        ...formData.details,
        [e.target.name]: e.target.value,
      },
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("/api/book", {
      method: "POST",
      body: JSON.stringify({ ...formData, service }),
    });

    alert("Booking submitted!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="contact" placeholder="Contact" onChange={handleChange} />

      <select onChange={(e) => setService(e.target.value)}>
        <option value="">Select Service</option>
        <option value="photobooth">Photobooth</option>
        <option value="studio">Studio</option>
        <option value="event">Event Coverage</option>
      </select>

      <input type="date" name="date" onChange={handleChange} />

      {/* Dynamic Fields */}
      {service === "photobooth" && (
        <>
          <input
            name="hours"
            placeholder="Hours"
            onChange={handleDetailChange}
          />
          <input
            name="location"
            placeholder="Location"
            onChange={handleDetailChange}
          />
        </>
      )}

      {service === "studio" && (
        <>
          <input
            name="shootType"
            placeholder="Type of Shoot"
            onChange={handleDetailChange}
          />
          <input
            name="pax"
            placeholder="Number of People"
            onChange={handleDetailChange}
          />
        </>
      )}

      <button type="submit">Submit</button>
    </form>
  );
}
