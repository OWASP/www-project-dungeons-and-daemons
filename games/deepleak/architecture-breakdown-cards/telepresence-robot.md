# Telepresence Robot — Architecture Breakdown

- **L0 Security Boundary:** Office Communication
- **System Description Card:** [telepresence-robot.md](/games/deepleak/system-description-cards/telepresence-robot)
- **DFD Diagram:** [telepresence-robot.drawio](/downloads/deepleak/diagrams/telepresence-robot.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

## Architecture Breakdown

### Connected Components & External Entities
- **Off-Site Remote Employees:** Book sessions, steer the wheelbase/gimbal, and participate in chat via browser over HTTP `:80` and `ws://`.
- **On-Site Coworkers:** Interact face-to-face with remote employees through the robot's HD camera, display, and microphone array.
- **External TURN / STUN Relay:** Relays RTP/UDP `:3478` audio and video streams between remote networks and the office.
- **AI VoIP System:** Bridges office phone calls, video conferencing, and chat over `RTP / SIP / ws://`.

### Internal Processes
- **1.0 WebRTC & SIP/RTP Media Handler (`PJSIP / RTP UDP / SIP :5060 / ws://`):** Manages live bidirectional audio/video conferencing, forwards frames to Process `3.0`, and writes meeting recordings to NFSv3.
- **2.0 Remote Drive & Gimbal Web UI (`React 16 / jQuery 2.1 / HTTP :80 / ws://`):** Serves the browser-based driving interface and `static/config.js`, relaying velocity and turn vectors to Process `4.0`.
- **3.0 AI Noise & Auto-Follow Vision (`Python / OpenCV / DeepLeak Multimodal HTTP`):** Filters background noise and tracks active speakers to generate autonomous ROS follow commands.
- **4.0 Wheel Motor & Collision Control (`C++ / ROS 1 / Serial USB`):** Executes manual drive vectors and waypoint navigation using coordinates read from MySQL 5.7.
- **5.0 Session & Booking Manager (`Express.js / JWT HS256 / localStorage`):** Coordinates robot reservations, manages active sessions in Redis (`:6379`), and queries office room waypoints from MySQL 5.7.

### Data Stores & Storage
- **D1 Recorded Meetings & Captures (`Shared Corporate NAS / NFSv3 Mount`):** Network-attached storage archiving recorded videoconference sessions.
- **D2 Session Tokens & User Profiles (`Redis :6379 & Browser localStorage`):** Stores active booking state, user profiles, and client JWT tokens.
- **D3 Office Navigation Waypoints (`MySQL 5.7, Dynamic SQL`):** Relational database containing office room names and navigation coordinates.
- **D4 SIP & TURN Credentials (`Frontend Bundle static/config.js`):** Static client configuration file containing SIP and TURN relay parameters.

### Trust Boundaries
- **Telepresence Robot (`Ubuntu 18.04 / Chromium Kiosk / Office LAN`):** Mobile conferencing hardware, local ROS drive stack, web UI, and booking backend operating inside the office LAN.
- **Office VoIP & Shared Network Storage:** External AI VoIP hub and shared corporate NFSv3 NAS.
