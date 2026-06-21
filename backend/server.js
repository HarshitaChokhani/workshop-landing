// Simple Express backend for the workshop landing page.
// It exposes one endpoint: POST /api/enquiry

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5050;

// Middleware
app.use(cors()); // allow the React app to call this server
app.use(express.json()); // parse JSON request bodies

// A quick check that the server is running.
app.get("/", (req, res) => {
  res.send("Workshop backend is running.");
});

// Handle registration enquiries.
app.post("/api/enquiry", (req, res) => {
  const { name, email, phone } = req.body;

  // Make sure all fields are present.
  if (!name || !email || !phone) {
    return res.status(400).json({
      success: false,
      message: "All fields are required.",
    });
  }

  // In a real project we would save this to a database here.
  // For now we just log it so we can see the enquiry came through.
  console.log("New enquiry received:", { name, email, phone });

  // Send back a success response.
  return res.json({
    success: true,
    message: "Registration successful",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
