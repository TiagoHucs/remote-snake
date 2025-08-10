const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static('public'));

let displays = new Set(); // ids of display clients

io.on('connection', (socket) => {
  console.log('conn:', socket.id);

  socket.on('role', (role) => {
    if (role === 'display') {
      displays.add(socket.id);
      console.log('display connected', socket.id);
    } else if (role === 'controller') {
      console.log('controller connected', socket.id);
    }
  });

  // controller -> server -> all displays
  socket.on('dir', (data) => {
    // data = {dir: 'left'|'right'|'up'|'down'}
    displays.forEach(id => {
      io.to(id).emit('dir', data);
    });
  });

  socket.on('disconnect', () => {
    console.log('disconnect', socket.id);
    displays.delete(socket.id);
  });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
