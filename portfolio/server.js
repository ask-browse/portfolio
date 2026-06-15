const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const { Project, Contact } = require('./model');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/portfolio')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Get Projects
app.get('/projects', async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

// Add Contact
app.post('/contact', async (req, res) => {
  const contact = new Contact(req.body);
  await contact.save();
  res.json({message: "Saved"});
});

// Sample Data Insert (Run once)
app.get('/add', async (req, res) => {
  await Project.insertMany([
    {
      title: "Portfolio Website",
      description: "My personal portfolio",
      github: "https://github.com/yourprofile"
    },
    {
      title: "AI Interview System",
      description: "Smart AI project",
      github: "https://github.com/yourprofile"
    }
  ]);
  res.send("Data Added");
});

app.listen(5000, () => console.log("Server running on port 5000"));