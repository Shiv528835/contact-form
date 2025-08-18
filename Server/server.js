import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Register route
app.post("/register", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  res.status(201).json({ message: "User registered successfully!" });
});

// ✅ Login route
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Dummy check for now (replace with DB later)
  if (email === "test@example.com" && password === "123456") {
    return res.json({ message: "Login successful!" });
  } else {
    return res.status(401).json({ message: "Invalid credentials" });
  }
});

// ✅ Start server
app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});
