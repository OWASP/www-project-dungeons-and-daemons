# Robotic Floor Scrubber — Architecture Breakdown

- **L0 Security Boundary:** Facility Maintenance, Sanitation
- **System Description Card:** [robotic-floor-scrubber.md](/games/deepleak/system-description-cards/robotic-floor-scrubber)
- **DFD Diagram:** [robotic-floor-scrubber.drawio](/downloads/deepleak/diagrams/robotic-floor-scrubber.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

## Architecture Breakdown

### Connected Components & External Entities
- **Janitorial Staff:** Operate manual drive controls, edit No-Go Zones, and download CSV scrubbing reports via the Vue 2 tablet UI (`HTTP :80`, Basic Auth).
- **Other Building Tenants:** Share the commercial corridors, floor maps, and No-Go Zone boundaries across all building floors.
- **DeepLeak Fleet Orchestration:** Sends floor-scrubbing assignments over HTTP `:8080` into Process `1.0`.
- **Vendor IoT & OTA Server:** Exchanges MQTT `:1883` fleet telemetry and delivers `.tar.gz` software updates over HTTP GET.

### Internal Processes
- **1.0 DeepLeak Command Listener (`Go net/http :8080 / Plain JSON`):** Receives scheduled scrubbing zone tasks from DeepLeak Fleet Orchestration and forwards them to Process `2.0`.
- **2.0 AI Spill & Scrubbing Planner (`Python / DeepLeak VLM HTTP / YOLOv8 / LangChain`):** Inspects floor camera feeds for spills, queries MongoDB No-Go Zones, uploads spill snapshots to Azure Blob Storage via SAS URL, and issues pump/brush commands over Modbus/TCP.
- **3.0 Water, Detergent & Brush PLC (`Modbus/TCP :502 / CAN Bus / Relays`):** Controls water dispensing, detergent flow, rotating brush RPM, and dirty-water vacuum recovery, recording usage in SQLite.
- **4.0 Janitorial Tablet Control UI (`Vue 2 / HTTP :80 / Basic Auth`):** Tablet frontend for manual pump/drive operation, editing tenant floor boundaries in MongoDB, and exporting `/public/*.csv` logs.
- **5.0 Cloud Fleet Sync & OTA Agent (`Cron / curl HTTP .tar.gz / MQTT :1883`):** Reads connection settings from `docker-compose.yml`, streams telemetry over MQTT `:1883`, and downloads scheduled `.tar.gz` OTA packages over HTTP GET.

### Data Stores & Storage
- **D1 Multi-Tenant Maps & No-Go Zones (`MongoDB 4.0 :27017, All Tenants`):** Document database storing floor layouts and restricted No-Go Zones across all building companies.
- **D2 Scrubbing & Chemical Logs (`SQLite .db + CSV Export /public`):** Records scrubbing run histories, detergent consumption, and downloadable CSV reports.
- **D3 Spill Camera Snapshots (`Azure Blob Storage, Shared SAS URL`):** Cloud storage archiving floor spill photographs uploaded via SAS URL.
- **D4 Wi-Fi, MQTT & Admin Credentials (`docker-compose.yml /opt/scrubber`):** Compose configuration storing wireless, MQTT, SAS URL, and tablet UI settings.

### Trust Boundaries
- **Robotic Floor Scrubber (`Industrial Linux / Docker --privileged / Shared Floors`):** Heavy commercial cleaning machine, Docker container stack, PLC relays, and local storage roaming shared building floors.
- **Fleet Core & Vendor IoT Cloud:** DeepLeak orchestration, Azure Blob storage, and vendor MQTT/OTA infrastructure.
