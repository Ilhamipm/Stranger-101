const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Allow all origins for this demo
    methods: ["GET", "POST"]
  }
});

// State
let users = [];

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Handle user registration (ID announcement)
  socket.on('register', (userId) => {
    // Remove keeping the old ID if it exists for this socket
    users = users.filter(u => u.socketId !== socket.id);
    
    // Add new user
    users.push({
      socketId: socket.id,
      userId: userId,
      online: true
    });
    
    // Broadcast updated user list
    io.emit('user_list', users.map(u => ({ userId: u.userId, socketId: u.socketId })));
    console.log(`User registered: ${userId} (${socket.id})`);
  });

  // Handle Direct Messages
  socket.on('private_message', ({ toUserId, message, fromUserId }) => {
    const targetUser = users.find(u => u.userId === toUserId);
    if (targetUser) {
      io.to(targetUser.socketId).emit('private_message', {
        from: fromUserId,
        message: message,
        timestamp: new Date().toISOString()
      });
    }
  });

  // Handle Disconnect
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    users = users.filter(u => u.socketId !== socket.id);
    io.emit('user_list', users.map(u => ({ userId: u.userId, socketId: u.socketId })));
  });
});

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`SERVER RUNNING ON PORT ${PORT}`);
});
