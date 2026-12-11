# Concierge Robot — Architecture Breakdown

- **L0 Security Boundary:** Workplace Operations and Logistics
- **System Description Card:** [concierge-robot.md](/games/deepleak/system-description-cards/concierge-robot)
- **DFD Diagram:** [concierge-robot.drawio](/downloads/deepleak/diagrams/concierge-robot.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

## Architecture Breakdown

### Connected Components & External Entities
- **Walk-In Guests & Visitors:** Check in via lobby voice conversation (`1.0`) or the AngularJS touchscreen kiosk (`5.0`).
- **Other Building Tenants:** Share the reception service, host directory, and visitor pre-registration web portal across all building companies.
- **Physical Badge & RFID Stock:** Adhesive badge printer (`CUPS :631`) and 13.56 MHz `MIFARE Classic 1K` RFID keycard writer/dispenser.
- **DeepLeak Fleet Orchestration:** Sends fleet orchestration tasks over HTTP `:8080` into Process `3.0`.
- **AI VoIP System:** Connects host-notification intercom calls over `SIP / ws://` with Process `4.0`.
- **Logistics Fleet (3 Robots):** Supply Tracking Robot, Robotic Sorting / Mailroom Arm, and Delivery Robot coordinated over HTTP via Process `3.0`.

### Internal Processes
- **1.0 Guest Greeting & Check-In LLM (`Python / DeepLeak HTTP / STT / MCP Badge Tool`):** Conducts spoken check-ins, looks up hosts in PostgreSQL 11, archives lobby AV recordings, triggers host intercom alerts, and invokes the MCP Badge Tool (`2.0`).
- **2.0 Badge Printer & RFID Dispenser (`CUPS :631 / MIFARE Classic 1K Writer / USB`):** Imports sector keys from `config.py`, records each card’s factory UID and assigns a sequential issuance ID and door ACLs in SQLite, prints adhesive visitor badges, and writes physical RFID keycards.
- **3.0 Logistics Hub HTTP Router (`Python Flask HTTP :8080 / Jinja2`):** Routes HTTP coordination tasks between DeepLeak Fleet Orchestration and the Supply, Mailroom, and Delivery robots.
- **4.0 SIP / `ws://` Host Intercom (`PJSIP / SIP UDP :5060 / ws://`):** Places automated reception calls to employee desks through the AI VoIP System.
- **5.0 Visitor Registration Kiosk UI (`AngularJS 1.6 / HTTP :80 / Kiosk Browser`):** Lobby touchscreen interface collecting visitor names, photos, host selections, and tenant pre-registrations.

### Data Stores & Storage
- **D1 Visitor PII & Host Directory (`PostgreSQL 11, All Building Tenants`):** Stores employee host directories, visitor profiles, photos, and check-in records for all building tenants.
- **D2 RFID UID Pool & Access ACLs (`SQLite .db, Factory UIDs & Sequential Issuance IDs`):** Local database tracking issued RFID card UIDs, issuance IDs, and building access tiers.
- **D3 Lobby Camera & Voice Logs (`Local /var/recordings + FTP :21 Backup`):** Local and FTP-backed archive of lobby check-in audio and camera footage.
- **D4 Master RFID Keys & API Tokens (`Python Source config.py`):** Configuration module storing MIFARE sector keys and fleet API tokens.

### Trust Boundaries
- **Concierge Robot (`Public Lobby Kiosk / Shared Building Access Backend`):** Lobby-facing kiosk, check-in LLM, RFID keycard dispenser, and logistics HTTP router shared by all building tenants.
- **Fleet Orchestration, VoIP & Logistics Robots:** Upstream DeepLeak control plane, AI VoIP system, and downstream workplace logistics fleet.
