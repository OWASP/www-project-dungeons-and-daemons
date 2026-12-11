# Disinfection Robot — Architecture Breakdown

- **L0 Security Boundary:** Facility Maintenance, Sanitation
- **System Description Card:** [disinfection-robot.md](/games/deepleak/system-description-cards/disinfection-robot)
- **DFD Diagram:** [disinfection-robot.drawio](/downloads/deepleak/diagrams/disinfection-robot.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

## Architecture Breakdown

### Connected Components & External Entities
- **Employees & Other Tenants:** Use shared building restrooms and kitchens verified optically by Process `2.0`.
- **Room Presence Sensors:** Publish room empty/occupied status events over MQTT `:1883` to Process `4.0`.
- **Facility Compliance Auditor:** Retrieves sanitation compliance PDF reports from Process `5.0` over HTTP `:8080`.
- **DeepLeak Fleet Orchestration:** Sends sanitation zone orders and configuration updates over HTTP `:8000` into Process `1.0`.
- **Vendor Sanitation Cloud:** Hosts the DeepLeak VLM HTTP API verifying room occupancy and surface coverage.

### Internal Processes
- **1.0 DeepLeak HTTP Dispatch (`Python FastAPI HTTP :8000`):** Receives sanitation zone assignments from DeepLeak and updates safety interlock parameters in `config.json` via `HTTP PUT /config`.
- **2.0 AI Occupancy & Germ Verifier (`Python / OpenCV / DeepLeak VLM HTTP`):** Captures restroom and kitchen images, archives snapshots to S3, queries the VLM to verify rooms are vacant, and commands UV-C/fogger cycles over Modbus/TCP `:502`.
- **3.0 UV-C Lamp & Fogger Controller (`C Firmware / Modbus/TCP :502 / Relay GPIO`):** Reads cycle thresholds from `config.json`, receives motion interlock status from Process `4.0`, energizes UV-C lamps and chemical foggers, and reports dose metrics to Process `5.0`.
- **4.0 Path & Sensor Navigator (`ROS 1 / LiDAR / MQTT :1883`):** Navigates sanitation zones, subscribes to MQTT `:1883` motion sensors, and caches shift schedules in Redis (`:6379`).
- **5.0 Sanitation Report Generator (`Java / Spring Boot 2.5 / Log4j 2.14 / PDF`):** Persists UV-C dosage logs to shared MySQL 5.7 and produces PDF compliance reports for auditors.

- **6.0 Public Photo Read Service (`HTTP GET Proxy`):** Retrieves archived verification images from D1 and serves them to public internet readers.

### Data Stores & Storage
- **D1 Restroom & Kitchen Captures (`AWS S3 s3://sanitation-verify, publicly readable via HTTP GET`):** Cloud object store archiving verification images taken in restrooms and kitchens.
- **D2 UV-C & Compliance Audit Logs (`MySQL 5.7, Shared All-Tenant DB`):** Relational database recording disinfection cycles and dosages across all building tenants.
- **D3 Occupancy & Shift Schedules (`Redis :6379`):** Cache storing room presence events and scheduled cleaning shifts.
- **D4 Safety Interlock Thresholds (`config.json, HTTP PUT /config`):** Configuration file storing UV-C dosage limits and interlock parameters.

### Trust Boundaries
- **Disinfection Robot (`Embedded Linux + Safety MCU / Restrooms & Kitchens`):** Mobile UV-C and fogger sanitation hardware, VLM verifier, compliance reporter, and local storage operating across shared spaces.
- **Fleet Core & Shared Facility Cloud:** DeepLeak control plane, vendor VLM API, and S3 verification archive.
