
# Echo Experiences Prototype

This is the **most simple working prototype** of the EchoStory + RydeSync concept:
one hard-coded Experience, one shared Room, and a synced play/pause audio player.

## What it includes

- A Node server (`server/server.js`) using Express + ws
- One hard-coded `ExperienceConfig` (`demo_experience01`)
- A minimal HTML/JS player at `/web/player.html`
- A WebSocket channel that syncs play/pause/seek across all connected clients
- A placeholder for your audio at `media/track1.mp3`

## Setup

1. Install dependencies:

   ```bash
   cd echo_experiences_prototype
   npm install
   ```

2. Add a demo audio file:

   - Place any `.mp3` file at:

     ```text
     media/track1.mp3
     ```

   - The hard-coded ExperienceConfig points at `/media/track1.mp3`.

3. Start the server:

   ```bash
   npm start
   ```

4. Open the player in your browser:

   ```text
   http://localhost:3000/web/player.html
   ```

   - Open this on **multiple devices** on the same network (pointing to your tower's IP/port)
   - When you hit **Play** or **Pause** on one, all connected clients should sync.

## How it maps to the bigger design

- **Experience** → `demo_experience01` JSON in `server/server.js`
- **Room** → the implicit global WebSocket channel
- **License / Host** → `IS_HOST = true` flag in `player.html` (hard-coded for now)

From here you can grow toward:

- Multiple Experiences (own endpoint per ID)
- Named Rooms instead of one global channel
- Real host vs guest roles
- Brag FX events
- Full EchoStory Builder UI on top of the Experience API
- On-prem RydeSync tower deployment

This prototype is deliberately tiny but proves the core loop:
**Experience → Room → Synced Playback**.
