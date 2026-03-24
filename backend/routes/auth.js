const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Group = require('../models/Group');

const router = express.Router();

const buildGroupPayload = (group) => ({
  id: group._id,
  groupName: group.groupName,
  groupCode: group.groupCode,
  teamId: group.teamId,
  members: group.members,
  projects: group.projects,
  achievements: group.achievements,
  contacts: group.contacts,
  domainInfo: group.domainInfo
});

const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

    if (!token) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    req.auth = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch (error) {
    return res.status(401).json({ message: 'Session expired. Please sign in again.' });
  }
};

router.post('/login', async (req, res) => {
  try {
    const { email, groupCode, password } = req.body;

    const group = await Group.findOne({ groupCode });
    if (!group) {
      return res.status(401).json({ message: 'Invalid group code' });
    }

    if (!group.allowedEmails.includes(email)) {
      return res.status(401).json({ message: 'Email not authorized' });
    }

    const isMatch = await bcrypt.compare(password, group.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    const token = jwt.sign(
      { email, groupId: group._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.json({
      token,
      message: 'Login successful',
      group: buildGroupPayload(group)
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server error' });
  }
});

router.get('/me', authenticate, async (req, res) => {
  try {
    const group = await Group.findById(req.auth.groupId);

    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    if (!group.allowedEmails.includes(req.auth.email)) {
      return res.status(403).json({ message: 'Email no longer authorized for this group' });
    }

    return res.json({
      user: {
        email: req.auth.email,
        group: buildGroupPayload(group)
      }
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Unable to load session' });
  }
});

module.exports = router;
