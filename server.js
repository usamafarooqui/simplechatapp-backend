import express from 'express';
import { createServer } from 'node:http';
import { Server } from 'socket.io';

const app = express();
const server = createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

const ROOM = 'group'
io.on('connection', (socket) => {
    console.log('a user connected', socket.id);
    socket.on('joinRoom', async (username) => {
        console.log("join room", username);
        await socket.join(ROOM);
        // send to all who are in group 
        // io.to(ROOM).emit('roomNotice', username);

        // broadcast (jis bnday ne event emit kia hai uske ilawa sab ko jayega)
        socket.to(ROOM).emit('roomNotice', username);

    })

    socket.on('chatMessage', (msg) => {
        socket.to(ROOM).emit('chatMessage', msg);
    })

    socket.on('typing', (userName) => {
        socket.to(ROOM).emit('typing', userName);
    })

    socket.on('stopTyping', (userName) => {
        socket.to(ROOM).emit('stopTyping', userName);
    })
});

app.get('/', (req, res) => {
    res.send('<h1>Hello world</h1>');
});

server.listen(3000, () => {
    console.log('server running at http://localhost:3000');
});