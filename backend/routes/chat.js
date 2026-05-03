const express = require('express');
const router = express.Router();
const Chat = require('../models/Chat');

// Get chat history between two users
router.get('/:userId/:otherId', async (req, res) => {
  try {
    const { userId, otherId } = req.params;
    const messages = await Chat.find({
      $or: [
        { senderId: userId, receiverId: otherId },
        { senderId: otherId, receiverId: userId }
      ]
    }).sort({ timestamp: 1 }).limit(50);
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Post a message (for persistence)
router.post('/send', async (req, res) => {
  try {
    const { senderId, receiverId, message, senderModel } = req.body;
    const newMessage = new Chat({ 
      senderId, 
      receiverId, 
      message,
      senderModel: senderModel || 'Child',
      timestamp: new Date()
    });
    await newMessage.save();
    res.status(201).json(newMessage);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
