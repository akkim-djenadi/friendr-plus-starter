import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import path from 'path';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.CORS_ORIGIN?.split(',') || '*', methods: ['GET','POST'] }
});

const PORT = process.env.PORT || 5174;

// Health check
app.get('/health', (req, res) => res.json({ ok: true }));

// Serve le front buildé (si présent)
const distPath = path.join(__dirname, '..', 'web', 'dist');
app.use(express.static(distPath));
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

// Socket.io demo
io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id);
  socket.on('chat:message', (msg) => {
    // broadcast à tous
    io.emit('chat:message', { id: socket.id, text: msg, at: Date.now() });
  });
  socket.on('disconnect', () => console.log('Socket disconnected:', socket.id));
});

server.listen(PORT, () => {
  console.log(`API listening on :${PORT}`);
});
