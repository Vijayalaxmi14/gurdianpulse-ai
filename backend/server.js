require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Models
const Parent = require('./models/Parent');
const Child = require('./models/Child');
const Chat = require('./models/Chat');
const DailyData = require('./models/DailyData');

app.use(cors());
app.use(express.json());

// Debug route
app.get('/debug/children', async (req, res) => {
  try {
    const Child = require('./models/Child');
    const children = await Child.find({}, 'email');
    res.json(children);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Health check
app.get('/', (req, res) => res.send('GuardianPulse Backend is ALIVE! 🚀'));

const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Atlas Connected!');
  })
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/data', require('./routes/data'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/alerts', require('./routes/alerts'));
app.use('/api/chat', require('./routes/chat'));
app.use('/api/streaks', require('./routes/streaks'));
app.use('/api/report', require('./routes/report'));
app.use('/api/children', require('./routes/children'));

// Socket.io for chat
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);
  
  socket.on('joinRoom', (roomId) => {
    socket.join(roomId);
    console.log(`Socket ${socket.id} joined room ${roomId}`);
  });

  socket.on('sendMessage', async (data) => {
    try {
      // Save message to database
      const newMessage = new Chat({
        senderId: data.senderId,
        receiverId: data.receiverId,
        message: data.message,
        senderModel: data.senderModel || 'Child',
        timestamp: new Date()
      });
      await newMessage.save();
      
      // Emit to EVERYONE globally for the demo to ensure 100% reception
      io.sockets.emit('newMessage', {
        ...newMessage.toObject(),
        _id: newMessage._id,
        roomId: data.roomId
      });
    } catch (error) {
      console.error('Message save error:', error);
      socket.emit('messageError', { error: 'Failed to save message' });
    }
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 8000;
app.get('/debug/parents', async (req, res) => {
  try {
    const parents = await Parent.find().select('name email');
    res.json(parents);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Emergency Force Link for Hackathon Demo
app.get('/api/debug/force-link', async (req, res) => {
  try {
    const parent = await Parent.findOne();
    if (!parent) return res.status(404).send("No parent found");
    
    // Link ALL children to this one parent for the demo
    const children = await Child.find();
    await Parent.updateMany({}, { linkedChildId: children[0]?._id });
    
    res.send(`<h1>🚀 GLOBAL LINK SUCCESS!</h1><p>All Parents are now linked to <b>${children[0]?.name}</b>.</p><p>Refresh your dashboards now!</p>`);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
