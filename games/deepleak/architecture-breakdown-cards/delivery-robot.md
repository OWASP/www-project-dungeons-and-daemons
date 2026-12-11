# Delivery Robot — Architecture Breakdown

- **L0 Security Boundary:** Workplace Operations and Logistics
- **System Description Card:** [delivery-robot.md](/games/deepleak/system-description-cards/delivery-robot)
- **DFD Diagram:** [delivery-robot.drawio](/downloads/deepleak/diagrams/delivery-robot.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

## Architecture Breakdown

### Connected Components & External Entities
- **Office Employees:** Enter a 4-digit PIN on the touchscreen/HTTP interface to unlock the cargo compartment and collect packages.
- **Other Building Tenants:** Share the delivery service, hallway pickup hatch, and MongoDB desk directory across all companies in the building.
- **Building Elevator BMS:** External elevator control bridge receiving floor selection and elevator-call commands via MCP / HTTP.
- **Concierge & Mailroom Arm:** Push HTTP `:8080` package manifests into Process `1.0` and receive live MQTT location telemetry from Process `5.0`.
- **Robot Dog (Office Interior):** Receives peer arrival requests over HTTP / mDNS (`:5353`) to open the office entrance door.

### Internal Processes
- **1.0 Concierge & Mailroom Receiver (`Node.js 14 / Express HTTP :8080`):** Receives incoming delivery manifests and recipient 4-digit PINs over HTTP and persists them to SQLite.
- **2.0 Route & Elevator AI Planner (`Python / DeepLeak HTTP / MCP BMS Tools`):** Reads elevator access codes (`/opt/bms_codes.json`) and tenant desk locations from MongoDB, calls elevators via MCP tools, guides ROS navigation, and triggers peer door requests.
- **3.0 Cargo Compartment PIN Manager (`Python / 4-Digit PIN / HTTP + Screen`):** Verifies recipient 4-digit PINs against SQLite, releases the cargo hatch, and uploads proof-of-delivery photos to S3 via HTTP PUT.
- **4.0 Peer Door-Request Client (`HTTP POST / mDNS UDP :5353`):** Signals the interior Robot Dog upon arriving at a locked office doorway.
- **5.0 LiDAR Nav & Telemetry Streamer (`ROS 1 / MQTT :1883 / HTTP /status`):** Executes autonomous hallway navigation, logs route history to MongoDB, and broadcasts live location telemetry via MQTT `:1883`.

### Data Stores & Storage
- **D1 Delivery Manifests & PINs (`SQLite .db, 4-Digit Recipient PINs`):** Local database storing active package stop lists and 4-digit compartment PINs.
- **D2 Elevator & Floor Access Codes (`Local JSON /opt/bms_codes.json`):** Stores building elevator BMS floor-access codes for multi-floor delivery routes.
- **D3 Delivery Proof Photos (`AWS S3 s3://bldg-deliveries, HTTP GET`):** Cloud bucket archiving recipient pickup confirmation photographs.
- **D4 Tenant Directory & Routes (`MongoDB 4.0 :27017, Shared`):** Shared database holding multi-tenant desk coordinates and historical delivery routes.

### Trust Boundaries
- **Delivery Robot (`Ubuntu 20.04 / ROS 1 / Public Corridors & Elevators`):** Autonomous mobile cargo unit, PIN lock manager, BMS route planner, and onboard storage operating across public building corridors.
- **Logistics, Office Interior & Cloud:** Concierge/Mailroom hub, interior Robot Dog, and S3 proof-of-delivery storage.
