import { WebSocketServer, WebSocket } from 'ws';

const wss = new WebSocketServer({ port: 8080 });

//connection event
wss.on('connection', (ws, req) => {
  const ip = req.socket.remoteAddress;
  console.log('Client connected from', ip);

  ws.on('message', (rawData) => {
    const message = rawData.toString();
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(`Server Broadcast: ${message}`);
      }
    });
  });
  ws.on('error', (error) => {
    console.error(`Error: ${error.message}: ${ip}`);
  });
  ws.on('close', () => {
    console.log('Client disconnected', ip);
  });
});

console.log('WebSocket server started on port 8080');
