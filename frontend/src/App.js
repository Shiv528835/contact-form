import React, { useState } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [response, setResponse] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/contact", form);
      setResponse(res.data.message);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setResponse("Something went wrong!");
    }
  };

  return (
    <div style={{ padding: 20, backgroundColor: "#b06dd7ff", minHeight: "100vh" }}>
      <center><h2>📬 Contact Us</h2></center>
      <form
        onSubmit={handleSubmit}
        style={{
          border: "5px solid #007BFF",
          backgroundColor: "#e5880eff",
          padding: "20px",
          borderRadius: "10px",
          maxWidth: "400px",
          margin: "auto",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)"
        }}
      >
        <input
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
          style={{
            width: "95%",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "7px",
            border: "1px solid #ccc"
          }}
        />
        <input
          name="email"
          type="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
          style={{
            width: "95%",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc"
          }}
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          required
          style={{
            width: "95%",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            minHeight: "50px"
          }}
        />
        <button
          type="submit"
          style={{
            backgroundColor: "#450ee9f5",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          
          Send
        </button>
      </form>
      <p style={{ textAlign: "center", marginTop: "20px" }}>{response}</p>
    </div>
  );
}

export default App;