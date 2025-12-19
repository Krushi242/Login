const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// connect database
mongoose.connect("mongodb+srv://patelkrushi242_db_user:DWoiedo1ZL8vyoNZ@cluster0.vyj5a0b.mongodb.net/")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// schema (structure of data)
const FormSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
  createdAt: { type: Date, default: Date.now }
});

// model
const Form = mongoose.model("Form", FormSchema);

// API route
app.post("/submit-form", async (req, res) => {
  try {
    await Form.create(req.body);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

// start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
