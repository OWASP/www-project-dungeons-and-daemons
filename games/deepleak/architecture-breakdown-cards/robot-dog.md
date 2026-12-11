# Robot Dog — Architecture Breakdown

- **L0 Security Boundary:** Hospitality and Employee Amenities
- **System Description Card:** [robot-dog.md](/games/deepleak/system-description-cards/robot-dog)
- **DFD Diagram:** [robot-dog.drawio](/downloads/deepleak/diagrams/robot-dog.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

## Architecture Breakdown

### Connected Components & External Entities
- **Office Employees:** Trigger sit/jump/fetch tricks via voice, Bluetooth SPP, or the HTTP `:8000` (`?key=...`) mobile app.
- **Office Badge Reader and Electric Strike:** Validates presented 13.56 MHz RFID credentials and releases the electric strike to unlock the door.
- **Robot Barista:** Sends coffee pickup notifications and employee desk targets over `HTTP / ws://`.
- **AI VoIP System:** Routes `SIP / ws://` voice and delivery coordination messages to Process `1.0`.
- **Robotic Vacuum Cleaner & Delivery Robot:** Shared building-services and logistics robots located outside the office that signal arrival via HTTP / mDNS (`:5353`).

### Internal Processes
- **1.0 SIP / `ws://` & Voice Listener (`Python / PJSIP / ws:// / Bluetooth SPP`):** Receives voice tricks, Bluetooth commands, Barista handoffs, and AI VoIP messages, forwarding motion tasks to `3.0` and peer prompts to `2.0`.
- **2.0 Peer-Robot Door-Access Agent (`Python / DeepLeak HTTP / MCP Door Tool / mDNS`):** Checks incoming peer-robot arrival requests against SQLite hostname/MAC entries and invokes the MCP Door Tool (`4.0`).
- **3.0 Locomotion & Coffee Balance (`C++ / ROS 1 Noetic / IMU & LiDAR`):** Controls quadruped balance, coffee-cup stabilization, and navigation while recording front-camera video to microSD.
- **4.0 Door Actuator & RFID Emulator (`PN532 NFC/RFID / Servo Arm / GPIO`):** Reads authorized credentials from `/etc/rfid_keys.json`, presents a credential to the badge reader, and pushes the door with its servo only after the electric strike releases.
- **5.0 Mobile Trick-App API (`FastAPI HTTP :8000 / Static API Key`):** Exposes trick execution (`chmod 777` scripts) and live `/stream` front-camera playback to employee mobile apps.

### Data Stores & Storage
- **D1 Cloned Office Master RFID Keys (`Local JSON /etc/rfid_keys.json`):** Stores office door RFID badge UIDs and keys used by the PN532 emulator.
- **D2 Peer Whitelist & Delivery Queue (`SQLite .db, Hostnames & MACs`):** Holds peer-robot hostnames/MAC addresses and active coffee delivery queues.
- **D3 Front-Cam Video Buffer (`microSD, HTTP /stream`):** Buffers and streams live quadruped camera footage.
- **D4 ROS Config & Trick Scripts (`Local Bash/Python, chmod 777`):** Directory storing ROS configurations and employee-customizable trick scripts.

### Trust Boundaries
- **Robot Dog (`Jetson Nano / ROS 1 Noetic / Badge-Protected Office Interior`):** Quadruped onboard compute, door-opening hardware, RFID emulator, and local storage operating inside the corporate office.
- **Hallway Robots & Office Comms:** Building-wide vacuum and delivery robots outside the office perimeter, plus the AI VoIP bridge.
