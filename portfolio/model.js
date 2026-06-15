const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  github: String
});

const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String
});

module.exports = {
  Project: mongoose.model('Project', projectSchema),
  Contact: mongoose.model('Contact', contactSchema)
};