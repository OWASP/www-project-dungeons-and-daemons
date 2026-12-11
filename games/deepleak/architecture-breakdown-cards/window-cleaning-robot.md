# Window Cleaning Robot — Architecture Breakdown

- **L0 Security Boundary:** Building Services & Maintenance
- **System Description Card:** [window-cleaning-robot.md](/games/deepleak/system-description-cards/window-cleaning-robot)
- **DFD Diagram:** [window-cleaning-robot.drawio](/downloads/deepleak/diagrams/window-cleaning-robot.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

## Architecture Breakdown

### Connected Components & External Entities
- **Office Manager:** Requests extra winter washes via IRC (`:6667`) routed through the AI VoIP System.
- **Other Building Tenants:** Share the facade-cleaning service, web admin scheduling panel, and live exterior camera stream across all floors.
- **Mobile App Operators:** Pair directly over BLE GATT ("Just Works") for on-site positioning and manual control.
- **AI VoIP System:** Delivers IRC wash commands encapsulated in `SIP MESSAGE (IRC) / ws://` (RFC 3428) to Process `1.0`.
- **Weather & DeepLeak API:** Supplies live weather forecasts and DeepLeak wash-planning outputs over HTTP REST JSON.
- **Vendor Firmware Mirror:** Hosts firmware `.bin` releases retrieved via FTP `:21`.

### Internal Processes
- **1.0 SIP-IRC Message Gateway (`Python 3.9 / SIP MESSAGE RFC 3428 / SIP :5060 / ws://`):** Receives IRC-over-SIP and chat commands, appends conversation history to `/tmp/chat.jsonl`, and passes wash requests to Process `2.0`.
- **2.0 Weather & Wash AI Agent (`Python / AutoGen / DeepLeak HTTP / eval()`):** Combines chat requests, weather forecasts, and SQLite facade coordinates to calculate wash schedules and suction PSI via `eval()` and sends Modbus/TCP `:502` commands to Process `3.0`.
- **3.0 Suction & Motor Controller (`C Firmware / CAN Bus / Modbus/TCP :502`):** Operates the vacuum adhesion system, scrubbing pads, and climbing motors; an independent hardwired pressure interlock inhibits climbing motion if suction falls below its safe threshold. A rated tether provides backup fall protection.
- **4.0 Web Admin & BLE Pairing (`Lighttpd HTTP :80 / Telnet :23 / BLE GATT`):** Provides scheduling, manual motor/suction controls that can bypass Process `2.0` software checks, credential management, and FTP firmware downloads into `D3`. Manual commands cannot bypass the hardwired pressure interlock; a rated tether provides backup fall protection.
- **5.0 Exterior Facade Streamer (`FFmpeg / RTSP :554 / MJPEG HTTP`):** Streams live exterior window-cleaning video to building tenants and operators.

### Data Stores & Storage
- **D1 Building Facade Floorplans (`SQLite .db, All-Tenant Windows`):** Stores glass pane coordinates, window dimensions, and tenant cleaning zones across the entire building exterior.
- **D2 IRC Chat & Wash History (`JSONL Flat File /tmp/chat.jsonl`):** Records historical IRC wash commands and chat context.
- **D3 Firmware & OTA Cache (`Local Flash /opt/fw/*.bin`):** Holds downloaded firmware binaries loaded by the suction and motor controller.
- **D4 Wi-Fi & Admin Credentials (`wpa_supplicant.conf / creds.json`):** Stores wireless network profiles and operator login configuration.

### Trust Boundaries
- **Window Cleaning Robot (`ARM / BusyBox Linux 4.9 / Shared Building Wi-Fi`):** Onboard climbing controller, suction PLC interface, web/BLE management, and local flash storage.
- **External Services & Shared Cloud:** AI VoIP messaging hub, external weather/LLM HTTP APIs, and the vendor FTP firmware mirror.
