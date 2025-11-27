
const path = require('path');
const express = require('express');
const http = require('http');
const WebSocket = require('ws');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Minimal hard-coded ExperienceConfig
const experience = {
  "id": "demo_experience01",
  "name": "Demo Story",
  "tracks": [
    {
      "id": "t1",
      "title": "Demo Track One",
      "src": "/media/track1.mp3"
    }
  ],
  "themePreset": "minimal_dark",
  "features": {
    "visualizer": false,
    "crossfade": false
  },
  "fxPacks": []
};

// Serve static assets
app.use('/media', express.static(path.join(__dirname, '..', 'media')));
app.use('/web', express.static(path.join(__dirname, '..', 'web')));

// Simple API endpoint to fetch the demo experience
app.get('/api/experiences/demo_experience01', (req, res) => {
  res.json(experience);
});

// Broadcast helper
function broadcast(message) {
  const data = JSON.stringify(message);
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(data);
    }
  });
}

// WebSocket for simple room sync (one global room)
wss.on('connection', (ws) => {
  console.log('Client connected');

  ws.on('message', (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw.toString());
    } catch (e) {
      console.error('Invalid message', raw.toString());
      return;
    }

    if (msg.type === 'play' || msg.type === 'pause' || msg.type === 'seek') {
      broadcast(msg);
    }
  });

  ws.on('close', () => {
    console.log('Client disconnected');
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Echo Experiences prototype running at http://localhost:${PORT}/web/player.html`);
});
