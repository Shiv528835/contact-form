const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;
  console.log("Received Contact:");
  console.log("Name: "+name);
  console.log("E-mail: "+email);
  console.log("Message: "+message);
  res.status(200).json({ message: "Form submitted successfully!" });
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));