const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const isBcryptHash = (value = '') =>
  value.startsWith('$2a$') || value.startsWith('$2b$') || value.startsWith('$2y$');

const groupSchema = new mongoose.Schema({
  groupCode: { type: String, required: true, unique: true },
  groupName: { type: String, required: true },
  teamId: { type: String, required: true },
  password: { type: String, required: true },
  allowedEmails: [{ type: String, required: true }],
  members: [{
    name: String,
    regNo: String,
    dept: String,
    year: String,
    photo: String,
    portfolio: {
      skills: [String],
      portfolioUrl: String,
      github: String,
      linkedin: String,
      bio: String
    }
  }],
  projects: {
    ongoing: [{
      name: String,
      description: String,
      members: [String]
    }],
    future: [{
      name: String,
      description: String,
      status: String
    }]
  },
  achievements: [{
    title: String,
    description: String,
    date: Date
  }],
  contacts: [{
    role: String,
    name: String,
    phone: String,
    collegeEmail: String,
    personalEmail: String,
    twitter: String,
    linkedin: String
  }],
  domainInfo: {
    tagline: String,
    description: String,
    website: String,
    focusAreas: [String]
  }
}, { timestamps: true });

groupSchema.pre('save', async function(next) {
  if (this.isModified('password') && !isBcryptHash(this.password)) {
    this.password = await bcrypt.hash(this.password, 12);
  }
  next();
});

module.exports = mongoose.model('Group', groupSchema);
