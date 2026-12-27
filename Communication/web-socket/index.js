const express = require('express')
const { createServer } = require('node:http');
const { join } = require('node:path');
const { Server } = require('socket.io')

const app = express()
const server = createServer(app);
const io = new Server(server)

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html')
});

io.on('connection', (socket) => {
  console.log("Connection established");

  socket.on('chat message', (msg) => {
    console.log('received message', msg)
    io.emit('chat message', msg)
  });


  socket.on('disconnect', () => {
    console.log("User disconnected")
  });

});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`)
})